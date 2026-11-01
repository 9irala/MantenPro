/** Formato de error que devuelve el GlobalExceptionHandler del backend */
export interface ApiError {
    timestamp?: string;
    status: number;
    error: string;
    detalles?: Record<string, string>;
}
