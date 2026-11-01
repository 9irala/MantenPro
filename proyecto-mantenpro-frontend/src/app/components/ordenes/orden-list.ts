import { Component, inject } from '@angular/core';
import { DataTable, Columna } from '../../shared/data-table/data-table';
import { PageHeader } from '../../shared/page-header/page-header';
import { ListaBase } from '../../shared/lista-base';
import { colorEstadoOrden } from '../../shared/estados';
import { OrdenMantenimiento, OrdenPayload } from '../../model/entidades';
import { OrdenService } from '../../services/orden.service';

@Component({
  selector: 'app-orden-list',
  imports: [PageHeader, DataTable],
  template: `
    <app-page-header titulo="Órdenes de mantenimiento" subtitulo="Trabajos preventivos y correctivos sobre la maquinaria"
      rutaNuevo="/intranet/ordenes/nuevo" textoBoton="Nueva orden" />
    <app-data-table [columnas]="columnas" [filas]="items()" [cargando]="cargando()" [verDetalle]="true"
      (ver)="ver($event)" (editar)="editar($event)" (eliminar)="eliminar($event)" />
  `,
})
export class OrdenList extends ListaBase<OrdenMantenimiento, OrdenPayload> {
  protected servicio = inject(OrdenService);
  protected ruta = '/intranet/ordenes';
  protected entidad = 'la orden';
  protected describir = (o: OrdenMantenimiento) => `#${o.id} - ${o.maquina?.nombre}`;

  ver(orden: OrdenMantenimiento) {
    this.router.navigate([this.ruta, orden.id]);
  }

  columnas: Columna<OrdenMantenimiento>[] = [
    { titulo: 'N°', valor: o => o.id },
    { titulo: 'Máquina', valor: o => o.maquina?.nombre },
    { titulo: 'Técnico', valor: o => o.tecnico?.nombre },
    { titulo: 'Tipo', valor: o => o.tipo },
    { titulo: 'Programada', valor: o => o.fechaProgramada },
    { titulo: 'Realizada', valor: o => o.fechaRealizada },
    { titulo: 'Estado', valor: o => o.estado, badge: o => colorEstadoOrden(o.estado) },
  ];
}
