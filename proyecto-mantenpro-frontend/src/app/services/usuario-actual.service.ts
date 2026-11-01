import { inject, Service } from '@angular/core';
import { catchError, map, Observable, of, tap } from 'rxjs';
import { Usuario } from '../model/entidades';
import { LoginService } from './login.service';
import { UsuarioService } from './usuario.service';

/**
 * El login solo devuelve el email, pero para comentar el backend necesita el id del usuario.
 * Este servicio busca al usuario autenticado en /api/usuarios (y lo guarda en memoria).
 */
@Service()
export class UsuarioActualService {
    private usuarios = inject(UsuarioService);
    private login = inject(LoginService);
    private cache: Usuario | null = null;

    obtener(): Observable<Usuario | null> {
        const email = this.login.getEmail().toLowerCase();
        if (this.cache && this.cache.email.toLowerCase() === email) {
            return of(this.cache);
        }
        return this.usuarios.listar().pipe(
            map(lista => lista.find(u => u.email.toLowerCase() === email) ?? null),
            tap(u => (this.cache = u)),
            catchError(() => of(null))
        );
    }
}
