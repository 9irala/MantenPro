import { Component, computed, ElementRef, HostListener, inject, OnInit, output, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter, map } from 'rxjs';
import { Usuario } from '../../model/entidades';
import { LoginService } from '../../services/login.service';
import { NotificacionService } from '../../services/notificacion.service';
import { UsuarioActualService } from '../../services/usuario-actual.service';

export interface Miga {
  texto: string;
  ruta: string;
  ultimo: boolean;
}

const ETIQUETAS: Record<string, string> = {
  maquinas: 'Máquinas',
  'tipos-maquina': 'Tipos de máquina',
  tecnicos: 'Técnicos',
  proveedores: 'Proveedores',
  repuestos: 'Repuestos',
  ordenes: 'Órdenes',
  usuarios: 'Usuarios',
  nuevo: 'Nuevo',
  editar: 'Editar',
};

/** Convierte una URL de la intranet en migas de pan: /intranet/ordenes/5/editar → Órdenes / Orden #5 / Editar */
export function construirMigas(url: string): Miga[] {
  const segmentos = url.split('?')[0].split('#')[0].split('/').filter(Boolean).slice(1); // sin "intranet"
  const migas: Omit<Miga, 'ultimo'>[] = [];
  let ruta = '/intranet';

  segmentos.forEach((seg, i) => {
    ruta += '/' + seg;
    if (/^\d+$/.test(seg)) {
      // los ids solo aparecen como miga en el detalle de una orden
      if (segmentos[i - 1] === 'ordenes') migas.push({ texto: `Orden #${seg}`, ruta });
      return;
    }
    migas.push({ texto: ETIQUETAS[seg] ?? seg, ruta });
  });

  return migas.map((m, i) => ({ ...m, ultimo: i === migas.length - 1 }));
}

/** Cabecera de la intranet: menú móvil, migas de pan, fecha y menú del usuario */
@Component({
  selector: 'app-header',
  imports: [RouterLink],
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header implements OnInit {
  private authService = inject(LoginService);
  private router = inject(Router);
  private usuarioActual = inject(UsuarioActualService);
  private notificaciones = inject(NotificacionService);
  private el = inject(ElementRef<HTMLElement>);

  /** Pide al layout abrir / cerrar el menú lateral (móvil) */
  menuToggle = output<void>();

  email = this.authService.getEmail();
  usuario = signal<Usuario | null>(null);
  menuUsuario = signal(false);

  hoy = (() => {
    const f = new Date().toLocaleDateString('es-PE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    return f.charAt(0).toUpperCase() + f.slice(1);
  })();

  private url = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map(e => e.urlAfterRedirects)
    ),
    { initialValue: this.router.url }
  );
  migas = computed(() => construirMigas(this.url()));

  nombre = computed(() => this.usuario()?.nombre ?? this.email);
  rol = computed(() => (this.usuario()?.role === 'ADMIN' ? 'Administrador' : 'Usuario'));
  iniciales = computed(() => {
    const partes = this.nombre().trim().split(/\s+/);
    const letras = partes.length > 1 ? partes[0][0] + partes[1][0] : partes[0].slice(0, 2);
    return letras.toUpperCase();
  });

  ngOnInit() {
    this.usuarioActual.obtener().subscribe(u => this.usuario.set(u));
  }

  cerrarSesion() {
    this.menuUsuario.set(false);
    this.authService.cerrarSesion();
    this.notificaciones.info('Sesión cerrada.');
    this.router.navigate(['/login']);
  }

  /** Cierra el menú del usuario al hacer clic fuera o al pulsar Escape */
  @HostListener('document:click', ['$event'])
  clicFuera(evento: Event) {
    if (!this.el.nativeElement.contains(evento.target)) this.menuUsuario.set(false);
  }

  @HostListener('document:keydown.escape')
  escape() {
    this.menuUsuario.set(false);
  }
}
