import { Component, inject } from '@angular/core';
import { DataTable, Columna } from '../../shared/data-table/data-table';
import { PageHeader } from '../../shared/page-header/page-header';
import { ListaBase } from '../../shared/lista-base';
import { colorEstadoMaquina } from '../../shared/estados';
import { Maquina, MaquinaPayload } from '../../model/entidades';
import { MaquinaService } from '../../services/maquina.service';

@Component({
  selector: 'app-maquina-list',
  imports: [PageHeader, DataTable],
  template: `
    <app-page-header titulo="Máquinas" subtitulo="Inventario de maquinaria de la planta"
      rutaNuevo="/intranet/maquinas/nuevo" textoBoton="Nueva máquina" />
    <app-data-table [columnas]="columnas" [filas]="items()" [cargando]="cargando()"
      [servidor]="true" [totalRegistros]="totalRegistros()"
      [paginaExterna]="pagina()" [totalPaginasExterno]="totalPaginas()"
      (cambioPagina)="cambiarPagina($event)" (cambioBusqueda)="buscar($event)"
      (editar)="editar($event)" (eliminar)="eliminar($event)" />
  `,
})
export class MaquinaList extends ListaBase<Maquina, MaquinaPayload> {
  protected override readonly paginado = true;
  protected servicio = inject(MaquinaService);
  protected ruta = '/intranet/maquinas';
  protected entidad = 'la máquina';
  protected describir = (m: Maquina) => m.nombre;

  columnas: Columna<Maquina>[] = [
    { titulo: 'Nombre', valor: m => m.nombre },
    { titulo: 'Modelo', valor: m => m.modelo },
    { titulo: 'N° de serie', valor: m => m.numeroSerie },
    { titulo: 'Tipo', valor: m => m.tipoMaquina?.nombre },
    { titulo: 'Fecha de compra', valor: m => m.fechaCompra },
    { titulo: 'Estado', valor: m => m.estado, badge: m => colorEstadoMaquina(m.estado) },
  ];
}