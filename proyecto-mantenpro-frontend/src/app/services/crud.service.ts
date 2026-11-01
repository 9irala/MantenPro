import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { API_URL } from '../app.constants';

/**
 * Servicio base con las operaciones CRUD contra la API REST.
 * T = lo que devuelve el backend, P = lo que se envía al crear/editar.
 */
export abstract class CrudService<T, P = T> {
    protected http = inject(HttpClient);
    protected abstract readonly endpoint: string;

    private get url() {
        return `${API_URL}/${this.endpoint}`;
    }

    listar() {
        return this.http.get<T[]>(this.url);
    }

    obtener(id: number) {
        return this.http.get<T>(`${this.url}/${id}`);
    }

    crear(item: P) {
        return this.http.post<T>(this.url, item);
    }

    actualizar(id: number, item: P) {
        return this.http.put<T>(`${this.url}/${id}`, item);
    }

    eliminar(id: number) {
        return this.http.delete<void>(`${this.url}/${id}`);
    }
}
