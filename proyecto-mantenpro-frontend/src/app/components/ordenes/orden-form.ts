import { Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { FieldError } from '../../shared/field-error/field-error';
import { PageHeader } from '../../shared/page-header/page-header';
import { FormBase } from '../../shared/form-base';
import { ESTADOS_ORDEN, Maquina, OrdenMantenimiento, OrdenPayload, Tecnico, TIPOS_ORDEN } from '../../model/entidades';
import { MaquinaService } from '../../services/maquina.service';
import { OrdenService } from '../../services/orden.service';
import { TecnicoService } from '../../services/tecnico.service';

@Component({
  selector: 'app-orden-form',
  imports: [ReactiveFormsModule, RouterLink, PageHeader, FieldError],
  templateUrl: './orden-form.html',
})
export class OrdenForm extends FormBase<OrdenMantenimiento, OrdenPayload> {
  protected servicio = inject(OrdenService);
  private maquinasService = inject(MaquinaService);
  private tecnicosService = inject(TecnicoService);
  protected rutaLista = '/intranet/ordenes';

  tipos = TIPOS_ORDEN;
  estados = ESTADOS_ORDEN;
  maquinas = signal<Maquina[]>([]);
  tecnicos = signal<Tecnico[]>([]);

  form = this.fb.group({
    tipo: this.fb.nonNullable.control('Preventivo', [Validators.required]),
    descripcion: this.fb.nonNullable.control('', [Validators.required, Validators.minLength(5)]),
    fechaProgramada: this.fb.nonNullable.control('', [Validators.required]),
    fechaRealizada: this.fb.nonNullable.control(''),
    estado: this.fb.nonNullable.control('Pendiente', [Validators.required]),
    maquinaId: this.fb.control<number | null>(null, [Validators.required]),
    tecnicoId: this.fb.control<number | null>(null, [Validators.required]),
  });

  protected override alIniciar() {
    forkJoin({ m: this.maquinasService.listar(), t: this.tecnicosService.listar() }).subscribe(({ m, t }) => {
      this.maquinas.set(m);
      this.tecnicos.set(t);
    });
  }

  protected armarPayload(): OrdenPayload {
    const v = this.form.getRawValue();
    return {
      tipo: v.tipo,
      descripcion: v.descripcion.trim(),
      fechaProgramada: v.fechaProgramada,
      fechaRealizada: v.fechaRealizada || null,
      estado: v.estado,
      maquina: { id: Number(v.maquinaId) },
      tecnico: { id: Number(v.tecnicoId) },
    };
  }

  protected cargarEnFormulario(o: OrdenMantenimiento) {
    this.form.patchValue({
      tipo: o.tipo,
      descripcion: o.descripcion,
      fechaProgramada: o.fechaProgramada,
      fechaRealizada: o.fechaRealizada ?? '',
      estado: o.estado,
      maquinaId: o.maquina?.id ?? null,
      tecnicoId: o.tecnico?.id ?? null,
    });
  }
}
