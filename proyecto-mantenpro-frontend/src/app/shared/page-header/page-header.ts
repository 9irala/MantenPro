import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Cabecera de página con título y (opcional) botón de "nuevo" */
@Component({
  selector: 'app-page-header',
  imports: [RouterLink],
  template: `
    <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
      <div>
        <h2 class="h3 fw-semibold mb-0">{{ titulo() }}</h2>
        @if (subtitulo()) {
          <p class="text-muted mb-0">{{ subtitulo() }}</p>
        }
      </div>
      <div class="d-flex gap-2">
        <ng-content />
        @if (rutaNuevo()) {
          <a class="btn btn-primary" [routerLink]="rutaNuevo()"><i class="bi bi-plus-lg me-1"></i>{{ textoBoton() }}</a>
        }
      </div>
    </div>
  `,
})
export class PageHeader {
  titulo = input.required<string>();
  subtitulo = input('');
  rutaNuevo = input('');
  textoBoton = input('Nuevo');
}
