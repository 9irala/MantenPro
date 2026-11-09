import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Footer } from '../footer/footer';
import { Header } from '../header/header';
import { UsuarioActualService } from '../../services/usuario-actual.service';

interface ItemMenu {
  ruta: string;
  texto: string;
  icono: string;
  exacto?: boolean;
}

/** Layout principal de la aplicación: menú lateral + header + contenido + footer */
@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive, Header, Footer],
  selector: 'app-intranet',
  styleUrl: './intranet.css',
  templateUrl: './intranet.html',
})
export class Intranet {
  menuAbierto = signal(false);

   private usuarioActual = inject(UsuarioActualService);
  esAdmin = signal(false);

  constructor() {
    this.usuarioActual.obtener().subscribe(u => this.esAdmin.set(u?.role === 'ADMIN'));
  }

  principal: ItemMenu[] = [
    { ruta: '/intranet', texto: 'Dashboard', icono: 'bi-speedometer2', exacto: true },
    { ruta: '/intranet/ordenes', texto: 'Órdenes', icono: 'bi-clipboard-check' },
  ];
  equipos: ItemMenu[] = [
    { ruta: '/intranet/maquinas', texto: 'Máquinas', icono: 'bi-gear-wide-connected' },
    { ruta: '/intranet/tipos-maquina', texto: 'Tipos de máquina', icono: 'bi-diagram-3' },
    { ruta: '/intranet/tecnicos', texto: 'Técnicos', icono: 'bi-person-gear' },
  ];
  inventario: ItemMenu[] = [
    { ruta: '/intranet/repuestos', texto: 'Repuestos', icono: 'bi-box-seam' },
    { ruta: '/intranet/proveedores', texto: 'Proveedores', icono: 'bi-truck' },
  ];

  administracion: ItemMenu[] = [
    { ruta: '/intranet/usuarios', texto: 'Usuarios', icono: 'bi-people' },
  ];
}
