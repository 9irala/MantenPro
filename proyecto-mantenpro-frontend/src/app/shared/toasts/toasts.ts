import { Component, inject } from '@angular/core';
import { NotificacionService } from '../../services/notificacion.service';

/** Contenedor de mensajes emergentes. Se coloca una sola vez en app.html */
@Component({
  selector: 'app-toasts',
  template: `
    <div class="toast-container position-fixed top-0 end-0 p-3" style="z-index: 2000">
      @for (n of servicio.notificaciones(); track n.id) {
        <div class="toast show align-items-center border-0 mb-2" [class]="'toast show align-items-center border-0 mb-2 text-bg-' + n.tipo" role="alert">
          <div class="d-flex">
            <div class="toast-body">{{ n.mensaje }}</div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" aria-label="Cerrar" (click)="servicio.cerrar(n.id)"></button>
          </div>
        </div>
      }
    </div>
  `,
})
export class Toasts {
  servicio = inject(NotificacionService);
}
