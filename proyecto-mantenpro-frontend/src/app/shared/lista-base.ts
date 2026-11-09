import { Directive, inject, signal, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { debounceTime, distinctUntilChanged, Subject } from 'rxjs';
import { CrudService } from '../services/crud.service';
import { ConfirmService } from '../services/confirm.service';
import { NotificacionService } from '../services/notificacion.service';

/**
 * Lógica común de las pantallas de listado: cargar, editar y eliminar.
 * Si la lista activa `paginado`, la carga y la búsqueda se hacen en el servidor.
 */
@Directive()
export abstract class ListaBase<T extends { id?: number }, P = T> implements OnInit {
  protected abstract readonly servicio: CrudService<T, P>;
  protected abstract readonly ruta: string;      // ej. '/intranet/maquinas'
  protected abstract readonly entidad: string;   // ej. 'la máquina'
  protected abstract describir(item: T): string; // texto para el mensaje de confirmación

  /** Las listas con paginación en el servidor lo sobrescriben con true */
  protected readonly paginado: boolean = false;
  readonly tamanoPagina = 8;

  protected router = inject(Router);
  private confirmacion = inject(ConfirmService);
  private notificaciones = inject(NotificacionService);

  items = signal<T[]>([]);
  cargando = signal(true);

  // Estado de la paginación en el servidor
  pagina = signal(1);          // la UI cuenta desde 1; la API desde 0
  totalPaginas = signal(1);
  totalRegistros = signal(0);

  private termino = '';
  private busquedas = new Subject<string>();

  constructor() {
    this.busquedas
      .pipe(debounceTime(300), distinctUntilChanged(), takeUntilDestroyed())
      .subscribe(q => {
        this.termino = q;
        this.pagina.set(1);
        this.cargar();
      });
  }

  ngOnInit() {
    this.cargar();
  }

  cargar() {
    this.cargando.set(true);

    if (!this.paginado) {
      this.servicio.listar().subscribe({
        next: datos => {
          this.items.set(datos);
          this.cargando.set(false);
        },
        error: () => this.cargando.set(false),
      });
      return;
    }

    this.servicio.listarPaginado(this.pagina() - 1, this.tamanoPagina, this.termino).subscribe({
      next: res => {
        // Si se eliminó el último registro de la página, retrocede una
        if (res.content.length === 0 && res.page > 0) {
          this.pagina.set(res.page);
          this.cargar();
          return;
        }
        this.items.set(res.content);
        this.totalPaginas.set(Math.max(1, res.totalPages));
        this.totalRegistros.set(res.totalElements);
        this.cargando.set(false);
      },
      error: () => this.cargando.set(false),
    });
  }

  cambiarPagina(pagina: number) {
    this.pagina.set(pagina);
    this.cargar();
  }

  buscar(texto: string) {
    this.busquedas.next(texto);
  }

  editar(item: T) {
    this.router.navigate([this.ruta, item.id, 'editar']);
  }

  async eliminar(item: T) {
    const ok = await this.confirmacion.confirmar(
      `¿Seguro que deseas eliminar ${this.entidad} "${this.describir(item)}"? Esta acción no se puede deshacer.`
    );
    if (!ok) return;

    this.servicio.eliminar(item.id!).subscribe({
      next: () => {
        this.notificaciones.exito('Registro eliminado correctamente.');
        this.cargar();
      },
    });
  }
}