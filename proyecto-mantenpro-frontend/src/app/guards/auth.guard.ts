import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { map } from 'rxjs';
import { LoginService } from '../services/login.service';
import { NotificacionService } from '../services/notificacion.service';
import { UsuarioActualService } from '../services/usuario-actual.service';

/** Protege la intranet: solo usuarios con un JWT vigente */
export const authGuard: CanActivateFn = () => {
  const authService = inject(LoginService);
  const enrutador = inject(Router);

  if (authService.isAutenticado()) {
    return true;
  }

  return enrutador.createUrlTree(['/login']);
};

/** Evita que un usuario ya autenticado vuelva a ver el login/registro */
export const guestGuard: CanActivateFn = () => {
  const authService = inject(LoginService);
  const enrutador = inject(Router);

  return authService.isAutenticado() ? enrutador.createUrlTree(['/intranet']) : true;
};

export const adminGuard: CanActivateFn = () => {
  const enrutador = inject(Router);
  const notificaciones = inject(NotificacionService);

  return inject(UsuarioActualService).obtener().pipe(
    map(usuario => {
      if (usuario?.role === 'ADMIN') {
        return true;
      }
      notificaciones.aviso('No tienes permisos para acceder a esa sección.');
      return enrutador.createUrlTree(['/intranet']);
    })
  );
};