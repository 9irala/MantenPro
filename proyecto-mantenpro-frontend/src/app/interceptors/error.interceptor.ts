import { HttpContextToken, HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { ApiError } from '../model/api-error';
import { LoginService } from '../services/login.service';
import { NotificacionService } from '../services/notificacion.service';

/** Si es true, el interceptor no muestra el mensaje (lo maneja el componente) */
export const OMITIR_TOAST = new HttpContextToken<boolean>(() => false);

/** Manejo centralizado de errores HTTP: muestra mensajes claros al usuario */
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const notificaciones = inject(NotificacionService);
  const login = inject(LoginService);
  const router = inject(Router);

  return next(req).pipe(
    catchError((err: HttpErrorResponse) => {
      if (req.context.get(OMITIR_TOAST)) {
        return throwError(() => err);
      }

      const api = err.error as ApiError | null;

      if (err.status === 0) {
        notificaciones.error('No se pudo conectar con el servidor. Verifica que el backend esté en ejecución.');
      } else if (err.status === 401) {
        login.cerrarSesion();
        notificaciones.aviso('Tu sesión expiró. Inicia sesión nuevamente.');
        router.navigate(['/login']);
      } else if (err.status === 403) {
        notificaciones.error('No tienes permisos para realizar esta acción.');
      } else if (req.method === 'DELETE' && err.status >= 500) {
        notificaciones.error('No se pudo eliminar: el registro está siendo usado por otros datos.');
      } else {
        notificaciones.error(api?.error ?? 'Ocurrió un error inesperado.');
      }
      return throwError(() => err);
    })
  );
};
