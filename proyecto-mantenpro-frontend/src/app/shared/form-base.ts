import { HttpErrorResponse } from '@angular/common/http';
import { Directive, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { aplicarErroresDelServidor } from './errores-servidor';
import { CrudService } from '../services/crud.service';
import { NotificacionService } from '../services/notificacion.service';

/**
 * Lógica común de los formularios de registro / edición:
 * - detecta si es "nuevo" o "editar" según la ruta (:id)
 * - valida antes de enviar
 * - muestra los errores de validación que devuelve el backend en cada campo
 */
@Directive()
export abstract class FormBase<T extends { id?: number }, P = T> implements OnInit {
  protected abstract readonly servicio: CrudService<T, P>;
  protected abstract readonly rutaLista: string;
  protected abstract armarPayload(): P;
  protected abstract cargarEnFormulario(item: T): void;

  abstract readonly form: FormGroup;

  protected fb = inject(FormBuilder);
  protected router = inject(Router);
  private route = inject(ActivatedRoute);
  private notificaciones = inject(NotificacionService);

  id = signal<number | null>(null);
  cargando = signal(false);
  guardando = signal(false);

  get esEdicion() {
    return this.id() !== null;
  }

  ngOnInit() {
    this.alIniciar();
    const idRuta = this.route.snapshot.paramMap.get('id');
    if (idRuta) {
      this.id.set(Number(idRuta));
      this.cargando.set(true);
      this.servicio.obtener(Number(idRuta)).subscribe({
        next: item => {
          this.cargarEnFormulario(item);
          this.cargando.set(false);
        },
        error: () => {
          this.cargando.set(false);
          this.router.navigate([this.rutaLista]);
        },
      });
    }
  }

  /** Gancho opcional para cargar listas de los <select> */
  protected alIniciar(): void {}

  guardar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.notificaciones.aviso('Revisa los campos marcados en el formulario.');
      return;
    }

    this.guardando.set(true);
    const payload = this.armarPayload();
    const peticion = this.esEdicion
      ? this.servicio.actualizar(this.id()!, payload)
      : this.servicio.crear(payload);

    peticion.subscribe({
      next: () => {
        this.guardando.set(false);
        this.notificaciones.exito(this.esEdicion ? 'Registro actualizado correctamente.' : 'Registro creado correctamente.');
        this.router.navigate([this.rutaLista]);
      },
      error: (err: HttpErrorResponse) => {
        this.guardando.set(false);
        aplicarErroresDelServidor(err, this.form);
      },
    });
  }

  /** true si el campo es inválido y el usuario ya lo tocó (para marcarlo en rojo) */
  invalido(campo: string): boolean {
    const c = this.form.get(campo);
    return !!c && c.invalid && (c.touched || c.dirty);
  }

  cancelar() {
    this.router.navigate([this.rutaLista]);
  }
}
