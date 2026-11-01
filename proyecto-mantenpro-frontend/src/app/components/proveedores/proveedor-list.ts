import { Component, inject } from '@angular/core';
import { DataTable, Columna } from '../../shared/data-table/data-table';
import { PageHeader } from '../../shared/page-header/page-header';
import { ListaBase } from '../../shared/lista-base';
import { Proveedor } from '../../model/entidades';
import { ProveedorService } from '../../services/proveedor.service';

@Component({
  selector: 'app-proveedor-list',
  imports: [PageHeader, DataTable],
  template: `
    <app-page-header titulo="Proveedores" subtitulo="Empresas que suministran los repuestos"
      rutaNuevo="/intranet/proveedores/nuevo" textoBoton="Nuevo proveedor" />
    <app-data-table [columnas]="columnas" [filas]="items()" [cargando]="cargando()"
      (editar)="editar($event)" (eliminar)="eliminar($event)" />
  `,
})
export class ProveedorList extends ListaBase<Proveedor> {
  protected servicio = inject(ProveedorService);
  protected ruta = '/intranet/proveedores';
  protected entidad = 'al proveedor';
  protected describir = (p: Proveedor) => p.nombre;

  columnas: Columna<Proveedor>[] = [
    { titulo: 'Nombre', valor: p => p.nombre },
    { titulo: 'Contacto', valor: p => p.contacto },
    { titulo: 'Teléfono', valor: p => p.telefono },
    { titulo: 'Email', valor: p => p.email },
  ];
}
