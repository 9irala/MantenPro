import { Component, inject } from '@angular/core';
import { ConfirmService } from '../../services/confirm.service';

/** Diálogo de confirmación reutilizable (ver ConfirmService). Se coloca una vez en app.html */
@Component({
  selector: 'app-confirm-dialog',
  template: `
    @if (servicio.datos(); as d) {
      <div class="modal-backdrop fade show"></div>
      <div class="modal fade show d-block" tabindex="-1" role="dialog">
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content shadow">
            <div class="modal-header">
              <h5 class="modal-title">{{ d.titulo }}</h5>
              <button type="button" class="btn-close" aria-label="Cerrar" (click)="servicio.responder(false)"></button>
            </div>
            <div class="modal-body">{{ d.mensaje }}</div>
            <div class="modal-footer">
              <button type="button" class="btn btn-outline-secondary" (click)="servicio.responder(false)">Cancelar</button>
              <button type="button" class="btn btn-danger" (click)="servicio.responder(true)">{{ d.textoConfirmar }}</button>
            </div>
          </div>
        </div>
      </div>
    }
  `,
})
export class ConfirmDialog {
  servicio = inject(ConfirmService);
}
