import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { API_URL } from '../app.constants';
import { LoginService } from '../services/login.service';

/** Rutas públicas: no necesitan token (login y registro) */
const RUTAS_PUBLICAS = ['/auth/login', '/auth/registro'];

/** Agrega el header "Authorization: Bearer <jwt>" a las peticiones hacia la API */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(LoginService).getToken();
  const esPublica = RUTAS_PUBLICAS.some(ruta => req.url.includes(ruta));

  if (token && req.url.startsWith(API_URL) && !esPublica) {
    req = req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });
  }
  return next(req);
};


