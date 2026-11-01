import { Directive, inject, signal, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CrudService } from '../services/crud.service';
import { ConfirmService } from '../services/confirm.service';
import { NotificacionService } from '../services/notificacion.service';

/**
 * Lógica común de las pantallas de listado: cargar, editar y eliminar.
 * Cada lista concreta solo define su servicio, su ruta y las columnas.
 */
@Directive()
export abstract class ListaBase<T extends { id?: number }, P = T> implements OnInit {
  protected abstract readonly servicio: CrudService<T, P>;
  protected abstract readonly ruta: string;      // ej. '/intranet/maquinas'
  protected abstract readonly entidad: string;   // ej. 'la máquina'
  protected abstract describir(item: T): string; // texto para el mensaje de confirmación

  protected router = inject(Router);
  private confirmacion = inject(ConfirmService);
  private notificaciones = inject(NotificacionService);

  items = signal<T[]>([]);
  cargando = signal(true);

  ngOnInit() {
    this.cargar();
  }

  cargar() {
    this.cargando.set(true);
    this.servicio.listar().subscribe({
      next: datos => {
        this.items.set(datos);
        this.cargando.set(false);
      },
      error: () => this.cargando.set(false),
    });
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
