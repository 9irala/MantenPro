import { Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FieldError } from '../../shared/field-error/field-error';
import { PageHeader } from '../../shared/page-header/page-header';
import { FormBase } from '../../shared/form-base';
import { ESTADOS_MAQUINA, Maquina, MaquinaPayload, TipoMaquina } from '../../model/entidades';
import { MaquinaService } from '../../services/maquina.service';
import { TipoMaquinaService } from '../../services/tipo-maquina.service';

@Component({
  selector: 'app-maquina-form',
  imports: [ReactiveFormsModule, RouterLink, PageHeader, FieldError],
  templateUrl: './maquina-form.html',
})
export class MaquinaForm extends FormBase<Maquina, MaquinaPayload> {
  protected servicio = inject(MaquinaService);
  private tiposService = inject(TipoMaquinaService);
  protected rutaLista = '/intranet/maquinas';

  estados = ESTADOS_MAQUINA;
  tipos = signal<TipoMaquina[]>([]);

  form = this.fb.group({
    nombre: this.fb.nonNullable.control('', [Validators.required]),
    modelo: this.fb.nonNullable.control('', [Validators.required]),
    numeroSerie: this.fb.nonNullable.control('', [Validators.required, Validators.minLength(3)]),
    fechaCompra: this.fb.nonNullable.control(''),
    estado: this.fb.nonNullable.control('Operativa', [Validators.required]),
    tipoMaquinaId: this.fb.control<number | null>(null, [Validators.required]),
  });

  protected override alIniciar() {
    this.tiposService.listar().subscribe(t => this.tipos.set(t));
  }

  protected armarPayload(): MaquinaPayload {
    const v = this.form.getRawValue();
    return {
      nombre: v.nombre.trim(),
      modelo: v.modelo.trim(),
      numeroSerie: v.numeroSerie.trim(),
      fechaCompra: v.fechaCompra || null,
      estado: v.estado,
      tipoMaquina: { id: Number(v.tipoMaquinaId) },
    };
  }

  protected cargarEnFormulario(m: Maquina) {
    this.form.patchValue({
      nombre: m.nombre,
      modelo: m.modelo,
      numeroSerie: m.numeroSerie,
      fechaCompra: m.fechaCompra ?? '',
      estado: m.estado,
      tipoMaquinaId: m.tipoMaquina?.id ?? null,
    });
  }
}
