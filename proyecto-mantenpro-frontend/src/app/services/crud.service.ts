import { HttpClient, HttpParams } from '@angular/common/http';
import { inject } from '@angular/core';
import { API_URL } from '../app.constants';
import { Pagina } from '../model/pagina';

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

    /** Solo disponible en los recursos cuyo backend tiene GET /<recurso>/paginado */
    listarPaginado(pagina: number, tamano: number, q = '') {
        let params = new HttpParams().set('page', pagina).set('size', tamano);
        if (q.trim()) params = params.set('q', q.trim());
        return this.http.get<Pagina<T>>(`${this.url}/paginado`, { params });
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