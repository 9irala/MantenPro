import { Component, inject } from '@angular/core';
import { DataTable, Columna } from '../../shared/data-table/data-table';
import { PageHeader } from '../../shared/page-header/page-header';
import { ListaBase } from '../../shared/lista-base';
import { Repuesto, RepuestoPayload } from '../../model/entidades';
import { RepuestoService } from '../../services/repuesto.service';

@Component({
  selector: 'app-repuesto-list',
  imports: [PageHeader, DataTable],
  template: `
    <app-page-header titulo="Repuestos" subtitulo="Inventario de piezas y su proveedor"
      rutaNuevo="/intranet/repuestos/nuevo" textoBoton="Nuevo repuesto" />
    <app-data-table [columnas]="columnas" [filas]="items()" [cargando]="cargando()"
      (editar)="editar($event)" (eliminar)="eliminar($event)" />
  `,
})
export class RepuestoList extends ListaBase<Repuesto, RepuestoPayload> {
  protected servicio = inject(RepuestoService);
  protected ruta = '/intranet/repuestos';
  protected entidad = 'el repuesto';
  protected describir = (r: Repuesto) => r.nombre;

  columnas: Columna<Repuesto>[] = [
    { titulo: 'Código', valor: r => r.codigo },
    { titulo: 'Nombre', valor: r => r.nombre },
    { titulo: 'Stock', valor: r => r.stock, badge: r => (r.stock <= 5 ? 'danger' : 'success') },
    { titulo: 'Precio unit.', valor: r => 'S/ ' + Number(r.precioUnitario).toFixed(2) },
    { titulo: 'Proveedor', valor: r => r.proveedor?.nombre },
  ];
}
