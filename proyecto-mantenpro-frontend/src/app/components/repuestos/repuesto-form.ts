import { Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FieldError } from '../../shared/field-error/field-error';
import { PageHeader } from '../../shared/page-header/page-header';
import { FormBase } from '../../shared/form-base';
import { Proveedor, Repuesto, RepuestoPayload } from '../../model/entidades';
import { ProveedorService } from '../../services/proveedor.service';
import { RepuestoService } from '../../services/repuesto.service';

@Component({
  selector: 'app-repuesto-form',
  imports: [ReactiveFormsModule, RouterLink, PageHeader, FieldError],
  templateUrl: './repuesto-form.html',
})
export class RepuestoForm extends FormBase<Repuesto, RepuestoPayload> {
  protected servicio = inject(RepuestoService);
  private proveedoresService = inject(ProveedorService);
  protected rutaLista = '/intranet/repuestos';

  proveedores = signal<Proveedor[]>([]);

  form = this.fb.group({
    nombre: this.fb.nonNullable.control('', [Validators.required, Validators.minLength(3)]),
    codigo: this.fb.nonNullable.control('', [Validators.required, Validators.minLength(3)]),
    stock: this.fb.control<number | null>(0, [Validators.required, Validators.min(0)]),
    precioUnitario: this.fb.control<number | null>(null, [Validators.required, Validators.min(0)]),
    proveedorId: this.fb.control<number | null>(null, [Validators.required]),
  });

  protected override alIniciar() {
    this.proveedoresService.listar().subscribe(p => this.proveedores.set(p));
  }

  protected armarPayload(): RepuestoPayload {
    const v = this.form.getRawValue();
    return {
      nombre: v.nombre.trim(),
      codigo: v.codigo.trim(),
      stock: Number(v.stock),
      precioUnitario: Number(v.precioUnitario),
      proveedor: { id: Number(v.proveedorId) },
    };
  }

  protected cargarEnFormulario(r: Repuesto) {
    this.form.patchValue({
      nombre: r.nombre,
      codigo: r.codigo,
      stock: r.stock,
      precioUnitario: r.precioUnitario,
      proveedorId: r.proveedor?.id ?? null,
    });
  }
}
