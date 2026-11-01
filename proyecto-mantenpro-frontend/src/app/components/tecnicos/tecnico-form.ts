import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, Validators } from '@angular/forms';
import { FieldError } from '../../shared/field-error/field-error';
import { PageHeader } from '../../shared/page-header/page-header';
import { FormBase } from '../../shared/form-base';
import { Tecnico } from '../../model/entidades';
import { TecnicoService } from '../../services/tecnico.service';

@Component({
  selector: 'app-tecnico-form',
  imports: [ReactiveFormsModule, PageHeader, FieldError],
  templateUrl: './tecnico-form.html',
})
export class TecnicoForm extends FormBase<Tecnico> {
  protected servicio = inject(TecnicoService);
  protected rutaLista = '/intranet/tecnicos';

  form = this.fb.nonNullable.group({
    nombre: ['', [Validators.required, Validators.minLength(3)]],
    especialidad: ['', [Validators.required, Validators.minLength(3)]],
    telefono: ['', [Validators.maxLength(15), Validators.pattern(/^[0-9+\-\s]*$/)]],
  });

  protected armarPayload(): Tecnico {
    const v = this.form.getRawValue();
    return { nombre: v.nombre.trim(), especialidad: v.especialidad.trim(), telefono: v.telefono.trim() || null };
  }

  protected cargarEnFormulario(t: Tecnico) {
    this.form.patchValue({ nombre: t.nombre, especialidad: t.especialidad, telefono: t.telefono ?? '' });
  }
}
