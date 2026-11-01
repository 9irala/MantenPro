import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, Validators } from '@angular/forms';
import { FieldError } from '../../shared/field-error/field-error';
import { PageHeader } from '../../shared/page-header/page-header';
import { FormBase } from '../../shared/form-base';
import { Proveedor } from '../../model/entidades';
import { ProveedorService } from '../../services/proveedor.service';

@Component({
  selector: 'app-proveedor-form',
  imports: [ReactiveFormsModule, PageHeader, FieldError],
  templateUrl: './proveedor-form.html',
})
export class ProveedorForm extends FormBase<Proveedor> {
  protected servicio = inject(ProveedorService);
  protected rutaLista = '/intranet/proveedores';

  form = this.fb.nonNullable.group({
    nombre: ['', [Validators.required, Validators.minLength(3)]],
    contacto: ['', [Validators.maxLength(100)]],
    telefono: ['', [Validators.maxLength(15), Validators.pattern(/^[0-9+\-\s]*$/)]],
    email: ['', [Validators.email]],
  });

  protected armarPayload(): Proveedor {
    const v = this.form.getRawValue();
    return {
      nombre: v.nombre.trim(),
      contacto: v.contacto.trim() || null,
      telefono: v.telefono.trim() || null,
      email: v.email.trim() || null,
    };
  }

  protected cargarEnFormulario(p: Proveedor) {
    this.form.patchValue({
      nombre: p.nombre,
      contacto: p.contacto ?? '',
      telefono: p.telefono ?? '',
      email: p.email ?? '',
    });
  }
}
