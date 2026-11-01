import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, Validators } from '@angular/forms';
import { FieldError } from '../../shared/field-error/field-error';
import { PageHeader } from '../../shared/page-header/page-header';
import { FormBase } from '../../shared/form-base';
import { TipoMaquina } from '../../model/entidades';
import { TipoMaquinaService } from '../../services/tipo-maquina.service';

@Component({
  selector: 'app-tipo-maquina-form',
  imports: [ReactiveFormsModule, PageHeader, FieldError],
  templateUrl: './tipo-maquina-form.html',
})
export class TipoMaquinaForm extends FormBase<TipoMaquina> {
  protected servicio = inject(TipoMaquinaService);
  protected rutaLista = '/intranet/tipos-maquina';

  form = this.fb.nonNullable.group({
    nombre: ['', [Validators.required, Validators.minLength(3)]],
    descripcion: [''],
  });

  protected armarPayload(): TipoMaquina {
    const v = this.form.getRawValue();
    return { nombre: v.nombre.trim(), descripcion: v.descripcion.trim() || null };
  }

  protected cargarEnFormulario(t: TipoMaquina) {
    this.form.patchValue({ nombre: t.nombre, descripcion: t.descripcion ?? '' });
  }
}
