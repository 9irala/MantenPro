export interface Pagina<T> {
  content: T[];
  page: number;          // índice de la página (empieza en 0)
  size: number;
  totalElements: number;
  totalPages: number;
  first: boolean;
  last: boolean;
}