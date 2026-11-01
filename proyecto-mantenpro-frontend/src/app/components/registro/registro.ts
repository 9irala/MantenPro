import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ApiError } from '../../model/api-error';
import { LoginService } from '../../services/login.service';
import { NotificacionService } from '../../services/notificacion.service';
import { FieldError } from '../../shared/field-error/field-error';

/** Validador: la confirmación debe coincidir con la contraseña */
function passwordsIguales(grupo: AbstractControl): ValidationErrors | null {
  const pass = grupo.get('password')?.value;
  const confirmar = grupo.get('confirmar')?.value;
  return pass === confirmar ? null : { noCoinciden: true };
}

@Component({
  selector: 'app-registro',
  imports: [ReactiveFormsModule, RouterLink, FieldError],
  templateUrl: './registro.html',
})
export class Registro {
  private fb = inject(FormBuilder);
  private authService = inject(LoginService);
  private notificaciones = inject(NotificacionService);
  private enrutador = inject(Router);

  form = this.fb.nonNullable.group(
    {
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmar: ['', [Validators.required]],
    },
    { validators: passwordsIguales }
  );

  error = signal('');
  cargando = signal(false);

  registrar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { nombre, email, password } = this.form.getRawValue();
    this.error.set('');
    this.cargando.set(true);

    this.authService.registrar({ nombre: nombre.trim(), email: email.trim(), password }).subscribe({
      next: () => {
        this.notificaciones.exito('Cuenta creada correctamente. Ya puedes iniciar sesión.');
        this.enrutador.navigate(['/login']);
      },
      error: (err: HttpErrorResponse) => {
        this.cargando.set(false);
        const api = err.error as ApiError | null;
        if (err.status === 0) {
          this.error.set('No se pudo conectar con el servidor.');
        } else if (api?.detalles) {
          for (const [campo, msg] of Object.entries(api.detalles)) {
            this.form.get(campo)?.setErrors({ server: msg });
            this.form.get(campo)?.markAsTouched();
          }
        } else if (err.status >= 500) {
          this.error.set('No se pudo crear la cuenta. Es posible que el correo ya esté registrado.');
        } else {
          this.error.set(api?.error ?? 'No se pudo crear la cuenta.');
        }
      },
    });
  }
}
