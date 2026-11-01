import { Component, computed, input, output, signal } from '@angular/core';

export interface Columna<T> {
  titulo: string;
  /** Valor que se muestra en la celda */
  valor: (fila: T) => string | number | null | undefined;
  /** Si se define, la celda se muestra como badge con ese color de Bootstrap (success, danger...) */
  badge?: (fila: T) => string;
}

/** Tabla reutilizable con búsqueda, paginación y acciones de editar / eliminar */
@Component({
  selector: 'app-data-table',
  templateUrl: './data-table.html',
  styleUrl: './data-table.css',
})
export class DataTable<T> {
  columnas = input.required<Columna<T>[]>();
  filas = input.required<T[]>();
  cargando = input(false);
  /** Si es true se muestra un botón "ver detalle" en cada fila */
  verDetalle = input(false);

  ver = output<T>();
  editar = output<T>();
  eliminar = output<T>();

  readonly porPagina = 8;
  busqueda = signal('');
  pagina = signal(1);

  filtradas = computed(() => {
    const q = this.busqueda().trim().toLowerCase();
    if (!q) return this.filas();
    return this.filas().filter(fila =>
      this.columnas().some(c => String(c.valor(fila) ?? '').toLowerCase().includes(q))
    );
  });

  totalPaginas = computed(() => Math.max(1, Math.ceil(this.filtradas().length / this.porPagina)));
  paginaActual = computed(() => Math.min(this.pagina(), this.totalPaginas()));
  visibles = computed(() => {
    const inicio = (this.paginaActual() - 1) * this.porPagina;
    return this.filtradas().slice(inicio, inicio + this.porPagina);
  });

  buscar(evento: Event) {
    this.busqueda.set((evento.target as HTMLInputElement).value);
    this.pagina.set(1);
  }

  irA(pagina: number) {
    this.pagina.set(Math.min(Math.max(1, pagina), this.totalPaginas()));
  }
}
