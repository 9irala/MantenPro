import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { LoginService } from '../services/login.service';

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
