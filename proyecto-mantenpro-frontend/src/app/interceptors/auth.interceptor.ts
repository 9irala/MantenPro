import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { API_URL } from '../app.constants';
import { LoginService } from '../services/login.service';

/** Agrega el header "Authorization: Bearer <jwt>" a las peticiones hacia la API */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(LoginService).getToken();

  if (token && req.url.startsWith(API_URL) && !req.url.includes('/auth/')) {
    req = req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });
  }
  return next(req);
};
