import { HttpClient, HttpContext } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { tap } from 'rxjs';
import { OMITIR_TOAST } from '../interceptors/error.interceptor';
import { API_URL } from '../app.constants';
import { AuthResponse, LoginRequest, RegistroRequest } from '../model/auth.interfaces';

@Service()
export class LoginService {
    private http = inject(HttpClient);
    private readonly AUTH_URL = `${API_URL}/auth/login`;
    // El componente de login/registro muestra sus propios mensajes de error
    private readonly propio = { context: new HttpContext().set(OMITIR_TOAST, true) };

    login(credenciales: LoginRequest) {
        return this.http.post<AuthResponse>(this.AUTH_URL, credenciales, this.propio).pipe(
            tap(response => {
                this.setToken(response.token);
                this.setEmail(response.email);
            })
        );
    }

    /** El registro de usuarios es público en el backend (POST /api/usuarios) */
    registrar(datos: RegistroRequest) {
        return this.http.post(`${API_URL}/usuarios`, datos, this.propio);
    }

    setToken(token: string): void {
        document.cookie = `jwt_token=${token}; path=/; max-age=604800; samesite=strict`;
    }

    setEmail(email: string): void {
        document.cookie = `jwt_email=${encodeURIComponent(email)}; path=/; max-age=604800; samesite=strict`;
    }

    getToken(): string | null {
        const match = document.cookie.match(new RegExp('(^| )jwt_token=([^;]+)'));
        return match ? match[2] : null;
    }

    getEmail(): string {
        const match = document.cookie.match(new RegExp('(^| )jwt_email=([^;]+)'));
        return match ? decodeURIComponent(match[2]) : '';
    }

    /** Hay token y todavía no venció (se lee el campo "exp" del JWT) */
    isAutenticado(): boolean {
        const token = this.getToken();
        if (!token) return false;
        try {
            const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
            return !payload.exp || payload.exp * 1000 > Date.now();
        } catch {
            return false;
        }
    }

    cerrarSesion() {
        document.cookie = `jwt_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT`;
        document.cookie = `jwt_email=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT`;
    }
}
