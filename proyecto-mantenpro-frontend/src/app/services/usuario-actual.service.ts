import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { catchError, Observable, of, tap } from 'rxjs';
import { API_URL } from '../app.constants';
import { Usuario } from '../model/entidades';
import { LoginService } from './login.service';

/** Obtiene al usuario autenticado desde GET /api/auth/me (y lo guarda en memoria). */
@Service()
export class UsuarioActualService {
    private http = inject(HttpClient);
    private login = inject(LoginService);
    private cache: Usuario | null = null;

    obtener(): Observable<Usuario | null> {
        const email = this.login.getEmail().toLowerCase();
        if (this.cache && this.cache.email.toLowerCase() === email) {
            return of(this.cache);
        }
        return this.http.get<Usuario>(`${API_URL}/auth/me`).pipe(
            tap(u => (this.cache = u)),
            catchError(() => of(null))
        );
    }
}