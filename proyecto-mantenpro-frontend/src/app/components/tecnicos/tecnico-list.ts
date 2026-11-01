import { Component, inject } from '@angular/core';
import { DataTable, Columna } from '../../shared/data-table/data-table';
import { PageHeader } from '../../shared/page-header/page-header';
import { ListaBase } from '../../shared/lista-base';
import { Tecnico } from '../../model/entidades';
import { TecnicoService } from '../../services/tecnico.service';

@Component({
  selector: 'app-tecnico-list',
  imports: [PageHeader, DataTable],
  template: `
    <app-page-header titulo="Técnicos" subtitulo="Personal responsable del mantenimiento"
      rutaNuevo="/intranet/tecnicos/nuevo" textoBoton="Nuevo técnico" />
    <app-data-table [columnas]="columnas" [filas]="items()" [cargando]="cargando()"
      (editar)="editar($event)" (eliminar)="eliminar($event)" />
  `,
})
export class TecnicoList extends ListaBase<Tecnico> {
  protected servicio = inject(TecnicoService);
  protected ruta = '/intranet/tecnicos';
  protected entidad = 'al técnico';
  protected describir = (t: Tecnico) => t.nombre;

  columnas: Columna<Tecnico>[] = [
    { titulo: 'Nombre', valor: t => t.nombre },
    { titulo: 'Especialidad', valor: t => t.especialidad },
    { titulo: 'Teléfono', valor: t => t.telefono },
  ];
}
