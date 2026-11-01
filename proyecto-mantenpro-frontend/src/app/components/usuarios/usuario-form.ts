import { Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule, Validators } from '@angular/forms';
import { FieldError } from '../../shared/field-error/field-error';
import { PageHeader } from '../../shared/page-header/page-header';
import { FormBase } from '../../shared/form-base';
import { ROLES_USUARIO, RolUsuario, Usuario, UsuarioPayload } from '../../model/entidades';
import { LoginService } from '../../services/login.service';
import { UsuarioService } from '../../services/usuario.service';

@Component({
  selector: 'app-usuario-form',
  imports: [ReactiveFormsModule, PageHeader, FieldError],
  templateUrl: './usuario-form.html',
})
export class UsuarioForm extends FormBase<Usuario, UsuarioPayload> {
  protected servicio = inject(UsuarioService);
  private login = inject(LoginService);
  protected rutaLista = '/intranet/usuarios';

  roles = ROLES_USUARIO;
  /** true si se está editando la cuenta con la que se inició sesión */
  esMiCuenta = signal(false);

  form = this.fb.nonNullable.group({
    nombre: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    role: ['USER' as RolUsuario, [Validators.required]],
  });

  protected armarPayload(): UsuarioPayload {
    const v = this.form.getRawValue();
    // Al editar, si la contraseña va vacía no se envía y el backend conserva la actual
    return { nombre: v.nombre.trim(), email: v.email.trim(), password: v.password || undefined, role: v.role };
  }

  protected cargarEnFormulario(u: Usuario) {
    // En edición la contraseña es opcional (pero si se escribe, mínimo 6 caracteres)
    const password = this.form.controls.password;
    password.setValidators([Validators.minLength(6)]);
    password.updateValueAndValidity();

    this.esMiCuenta.set(u.email.toLowerCase() === this.login.getEmail().toLowerCase());
    this.form.patchValue({ nombre: u.nombre, email: u.email, role: u.role });
  }
}
