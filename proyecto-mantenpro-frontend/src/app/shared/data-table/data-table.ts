import { Component, computed, input, output, signal } from '@angular/core';

export interface Columna<T> {
  titulo: string;
  /** Valor que se muestra en la celda */
  valor: (fila: T) => string | number | null | undefined;
  /** Si se define, la celda se muestra como badge con ese color de Bootstrap (success, danger...) */
  badge?: (fila: T) => string;
}

/**
 * Tabla reutilizable con búsqueda, paginación y acciones de editar / eliminar.
 * Modo local (por defecto): filtra y pagina en el navegador.
 * Modo servidor: muestra la página recibida y avisa con eventos cuando el usuario
 * cambia de página o busca; el componente padre pide los datos a la API.
 */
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

  // --- Modo servidor ---
  servidor = input(false);
  totalRegistros = input(0);
  paginaExterna = input(1);
  totalPaginasExterno = input(1);
  cambioPagina = output<number>();
  cambioBusqueda = output<string>();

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

  total = computed(() => (this.servidor() ? this.totalRegistros() : this.filtradas().length));

  totalPaginas = computed(() =>
    this.servidor()
      ? Math.max(1, this.totalPaginasExterno())
      : Math.max(1, Math.ceil(this.filtradas().length / this.porPagina))
  );

  paginaActual = computed(() =>
    this.servidor() ? this.paginaExterna() : Math.min(this.pagina(), this.totalPaginas())
  );

  visibles = computed(() => {
    if (this.servidor()) return this.filas();
    const inicio = (this.paginaActual() - 1) * this.porPagina;
    return this.filtradas().slice(inicio, inicio + this.porPagina);
  });

  buscar(evento: Event) {
    const texto = (evento.target as HTMLInputElement).value;
    this.busqueda.set(texto);
    if (this.servidor()) {
      this.cambioBusqueda.emit(texto);
    } else {
      this.pagina.set(1);
    }
  }

  irA(pagina: number) {
    const destino = Math.min(Math.max(1, pagina), this.totalPaginas());
    if (this.servidor()) {
      this.cambioPagina.emit(destino);
    } else {
      this.pagina.set(destino);
    }
  }
}