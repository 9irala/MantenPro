import { DatePipe, DecimalPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { Comentario, OrdenMantenimiento, OrdenRepuesto, Repuesto, Usuario } from '../../model/entidades';
import { ComentarioService } from '../../services/comentario.service';
import { ConfirmService } from '../../services/confirm.service';
import { NotificacionService } from '../../services/notificacion.service';
import { OrdenRepuestoService } from '../../services/orden-repuesto.service';
import { OrdenService } from '../../services/orden.service';
import { RepuestoService } from '../../services/repuesto.service';
import { UsuarioActualService } from '../../services/usuario-actual.service';
import { aplicarErroresDelServidor } from '../../shared/errores-servidor';
import { colorEstadoOrden } from '../../shared/estados';
import { FieldError } from '../../shared/field-error/field-error';
import { ahoraLocalIso } from '../../shared/fechas';
import { PageHeader } from '../../shared/page-header/page-header';

/**
 * Detalle de una orden de mantenimiento:
 * datos generales + repuestos utilizados (OrdenRepuesto) + bitácora de comentarios (Comentario).
 */
@Component({
  selector: 'app-orden-detalle',
  imports: [RouterLink, ReactiveFormsModule, DatePipe, DecimalPipe, PageHeader, FieldError],
  templateUrl: './orden-detalle.html',
})
export class OrdenDetalle implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private fb = inject(FormBuilder);
  private ordenService = inject(OrdenService);
  private ordenRepuestoService = inject(OrdenRepuestoService);
  private comentarioService = inject(ComentarioService);
  private repuestoService = inject(RepuestoService);
  private usuarioActual = inject(UsuarioActualService);
  private confirmacion = inject(ConfirmService);
  private notificaciones = inject(NotificacionService);

  readonly id = Number(this.route.snapshot.paramMap.get('id'));
  colorEstado = colorEstadoOrden;

  cargando = signal(true);
  orden = signal<OrdenMantenimiento | null>(null);
  usados = signal<OrdenRepuesto[]>([]);
  comentarios = signal<Comentario[]>([]);
  repuestos = signal<Repuesto[]>([]);
  usuario = signal<Usuario | null>(null);

  guardandoRepuesto = signal(false);
  guardandoComentario = signal(false);

  // edición en línea
  editandoRepuestoId = signal<number | null>(null);
  cantidadEdicion = signal(1);
  editandoComentarioId = signal<number | null>(null);
  textoEdicion = signal('');

  costoTotal = computed(() => this.usados().reduce((t, u) => t + u.cantidad * u.repuesto.precioUnitario, 0));
  /** Repuestos que todavía no se agregaron a esta orden */
  disponibles = computed(() => {
    const yaUsados = new Set(this.usados().map(u => u.repuesto.id));
    return this.repuestos().filter(r => !yaUsados.has(r.id));
  });

  formRepuesto = this.fb.group({
    repuestoId: this.fb.control<number | null>(null, [Validators.required]),
    cantidad: this.fb.control<number | null>(1, [Validators.required, Validators.min(1)]),
  });

  formComentario = this.fb.nonNullable.group({
    texto: ['', [Validators.required, Validators.minLength(3)]],
  });

  ngOnInit() {
    forkJoin({
      orden: this.ordenService.obtener(this.id),
      usados: this.ordenRepuestoService.listar(),
      comentarios: this.comentarioService.listar(),
      repuestos: this.repuestoService.listar(),
      usuario: this.usuarioActual.obtener(),
    }).subscribe({
      next: r => {
        this.orden.set(r.orden);
        this.usados.set(this.soloDeEstaOrden(r.usados));
        this.comentarios.set(this.ordenarComentarios(r.comentarios));
        this.repuestos.set(r.repuestos);
        this.usuario.set(r.usuario);
        this.cargando.set(false);
      },
      error: () => this.router.navigate(['/intranet/ordenes']),
    });
  }

  // ---------------- Repuestos utilizados ----------------

  agregarRepuesto() {
    if (this.formRepuesto.invalid) {
      this.formRepuesto.markAllAsTouched();
      return;
    }
    const v = this.formRepuesto.getRawValue();
    this.guardandoRepuesto.set(true);
    this.ordenRepuestoService
      .crear({ cantidad: Number(v.cantidad), orden: { id: this.id }, repuesto: { id: Number(v.repuestoId) } })
      .subscribe({
        next: () => {
          this.guardandoRepuesto.set(false);
          this.notificaciones.exito('Repuesto agregado a la orden.');
          this.formRepuesto.reset({ repuestoId: null, cantidad: 1 });
          this.recargarUsados();
        },
        error: (err: HttpErrorResponse) => {
          this.guardandoRepuesto.set(false);
          aplicarErroresDelServidor(err, this.formRepuesto);
        },
      });
  }

  editarCantidad(uso: OrdenRepuesto) {
    this.editandoRepuestoId.set(uso.id!);
    this.cantidadEdicion.set(uso.cantidad);
  }

  cambiarCantidad(evento: Event) {
    this.cantidadEdicion.set(Number((evento.target as HTMLInputElement).value));
  }

  guardarCantidad(uso: OrdenRepuesto) {
    const cantidad = this.cantidadEdicion();
    if (!Number.isInteger(cantidad) || cantidad < 1) {
      this.notificaciones.aviso('La cantidad debe ser un número entero de al menos 1.');
      return;
    }
    this.ordenRepuestoService
      .actualizar(uso.id!, { id: uso.id, cantidad, orden: { id: this.id }, repuesto: { id: uso.repuesto.id! } })
      .subscribe({
        next: () => {
          this.notificaciones.exito('Cantidad actualizada.');
          this.editandoRepuestoId.set(null);
          this.recargarUsados();
        },
      });
  }

  async quitarRepuesto(uso: OrdenRepuesto) {
    const ok = await this.confirmacion.confirmar(
      `¿Quitar "${uso.repuesto.nombre}" de esta orden?`, 'Quitar repuesto', 'Quitar'
    );
    if (!ok) return;
    this.ordenRepuestoService.eliminar(uso.id!).subscribe({
      next: () => {
        this.notificaciones.exito('Repuesto quitado de la orden.');
        this.recargarUsados();
      },
    });
  }

  // ---------------- Comentarios (bitácora) ----------------

  publicarComentario() {
    const usuario = this.usuario();
    if (!usuario) {
      this.notificaciones.aviso('No se pudo identificar tu usuario. Vuelve a iniciar sesión.');
      return;
    }
    if (this.formComentario.invalid) {
      this.formComentario.markAllAsTouched();
      return;
    }
    this.guardandoComentario.set(true);
    this.comentarioService
      .crear({
        texto: this.formComentario.getRawValue().texto.trim(),
        fechaHora: ahoraLocalIso(),
        orden: { id: this.id },
        usuario: { id: usuario.id! },
      })
      .subscribe({
        next: () => {
          this.guardandoComentario.set(false);
          this.notificaciones.exito('Comentario publicado.');
          this.formComentario.reset({ texto: '' });
          this.recargarComentarios();
        },
        error: (err: HttpErrorResponse) => {
          this.guardandoComentario.set(false);
          aplicarErroresDelServidor(err, this.formComentario);
        },
      });
  }

  puedeEditar(c: Comentario): boolean {
    return this.usuario()?.id === c.usuario.id;
  }

  puedeEliminar(c: Comentario): boolean {
    return this.puedeEditar(c) || this.usuario()?.role === 'ADMIN';
  }

  editarComentario(c: Comentario) {
    this.editandoComentarioId.set(c.id!);
    this.textoEdicion.set(c.texto);
  }

  cambiarTexto(evento: Event) {
    this.textoEdicion.set((evento.target as HTMLTextAreaElement).value);
  }

  guardarComentario(c: Comentario) {
    const texto = this.textoEdicion().trim();
    if (texto.length < 3) {
      this.notificaciones.aviso('El comentario debe tener al menos 3 caracteres.');
      return;
    }
    this.comentarioService
      .actualizar(c.id!, { id: c.id, texto, fechaHora: c.fechaHora, orden: { id: this.id }, usuario: { id: c.usuario.id! } })
      .subscribe({
        next: () => {
          this.notificaciones.exito('Comentario actualizado.');
          this.editandoComentarioId.set(null);
          this.recargarComentarios();
        },
      });
  }

  async eliminarComentario(c: Comentario) {
    const ok = await this.confirmacion.confirmar('¿Eliminar este comentario?', 'Eliminar comentario');
    if (!ok) return;
    this.comentarioService.eliminar(c.id!).subscribe({
      next: () => {
        this.notificaciones.exito('Comentario eliminado.');
        this.recargarComentarios();
      },
    });
  }

  // ---------------- utilidades ----------------

  /** Tras agregar / editar / quitar un repuesto el backend ajusta el stock, así que se vuelve a leer */
  private recargarUsados() {
    this.ordenRepuestoService.listar().subscribe(lista => this.usados.set(this.soloDeEstaOrden(lista)));
    this.repuestoService.listar().subscribe(lista => this.repuestos.set(lista));
  }

  private recargarComentarios() {
    this.comentarioService.listar().subscribe(lista => this.comentarios.set(this.ordenarComentarios(lista)));
  }

  /** El backend devuelve todos los registros: se filtran los de esta orden */
  private soloDeEstaOrden(lista: OrdenRepuesto[]): OrdenRepuesto[] {
    return lista.filter(u => u.orden.id === this.id);
  }

  private ordenarComentarios(lista: Comentario[]): Comentario[] {
    return lista
      .filter(c => c.orden.id === this.id)
      .sort((a, b) => (b.fechaHora ?? '').localeCompare(a.fechaHora ?? ''));
  }
}
