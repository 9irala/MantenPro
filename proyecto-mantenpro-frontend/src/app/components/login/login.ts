import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { LoginService } from '../../services/login.service';
import { FieldError } from '../../shared/field-error/field-error';

@Component({
  imports: [ReactiveFormsModule, RouterLink, FieldError],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private fb = inject(FormBuilder);
  private authService = inject(LoginService);
  private enrutador = inject(Router);

  form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
  });

  error = signal('');
  cargando = signal(false);
  verPassword = signal(false);

  iniciarSesion() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.error.set('');
    this.cargando.set(true);
    this.authService.login(this.form.getRawValue()).subscribe({
      next: () => this.enrutador.navigate(['/intranet']),
      error: (err: HttpErrorResponse) => {
        this.cargando.set(false);
        if (err.status === 0) {
          this.error.set('No se pudo conectar con el servidor. Verifica que el backend esté en ejecución.');
        } else if (err.status === 401) {
          this.error.set('Email o contraseña incorrectos.');
        } else {
          this.error.set(err.error?.error ?? 'No se pudo iniciar sesión. Inténtalo nuevamente.');
        }
      },
    });
  }
}
