import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { INFO_PROYECTO } from '../../app.constants';

/** Pie de página de la intranet: datos del sistema, enlaces rápidos e información del proyecto */
@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  styleUrl: './footer.css',
  templateUrl: './footer.html',
})
export class Footer {
  info = INFO_PROYECTO;
  anio = new Date().getFullYear();

  enlaces = [
    { ruta: '/intranet', texto: 'Dashboard' },
    { ruta: '/intranet/maquinas', texto: 'Máquinas' },
    { ruta: '/intranet/ordenes', texto: 'Órdenes de mantenimiento' },
    { ruta: '/intranet/repuestos', texto: 'Repuestos' },
  ];
}
