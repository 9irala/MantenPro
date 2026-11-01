import { Component, inject } from '@angular/core';
import { DataTable, Columna } from '../../shared/data-table/data-table';
import { PageHeader } from '../../shared/page-header/page-header';
import { ListaBase } from '../../shared/lista-base';
import { TipoMaquina } from '../../model/entidades';
import { TipoMaquinaService } from '../../services/tipo-maquina.service';

@Component({
  selector: 'app-tipo-maquina-list',
  imports: [PageHeader, DataTable],
  template: `
    <app-page-header titulo="Tipos de máquina" subtitulo="Categorías para clasificar el equipo de la planta"
      rutaNuevo="/intranet/tipos-maquina/nuevo" textoBoton="Nuevo tipo" />
    <app-data-table [columnas]="columnas" [filas]="items()" [cargando]="cargando()"
      (editar)="editar($event)" (eliminar)="eliminar($event)" />
  `,
})
export class TipoMaquinaList extends ListaBase<TipoMaquina> {
  protected servicio = inject(TipoMaquinaService);
  protected ruta = '/intranet/tipos-maquina';
  protected entidad = 'el tipo de máquina';
  protected describir = (t: TipoMaquina) => t.nombre;

  columnas: Columna<TipoMaquina>[] = [
    { titulo: 'Nombre', valor: t => t.nombre },
    { titulo: 'Descripción', valor: t => t.descripcion },
  ];
}
