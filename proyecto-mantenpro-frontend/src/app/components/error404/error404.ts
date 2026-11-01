import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-error404',
  template: `
    <div class="d-flex flex-column align-items-center justify-content-center text-center" style="min-height: 100vh">
      <h1 class="display-1 fw-bold text-primary">404</h1>
      <p class="fs-4">Página no encontrada</p>
      <a routerLink="/intranet" class="btn btn-primary">Volver al inicio</a>
    </div>
  `,
})
export class Error404 {}
