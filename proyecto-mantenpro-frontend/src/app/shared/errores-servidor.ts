import { HttpErrorResponse } from '@angular/common/http';
import { FormGroup } from '@angular/forms';
import { ApiError } from '../model/api-error';

/** Asocia los errores de validación del backend ({detalles: {campo: mensaje}}) a cada control del formulario */
export function aplicarErroresDelServidor(err: HttpErrorResponse, form: FormGroup) {
  const detalles = (err.error as ApiError | null)?.detalles;
  if (!detalles) return;
  for (const [campo, mensaje] of Object.entries(detalles)) {
    const control = form.get(campo);
    control?.setErrors({ server: mensaje });
    control?.markAsTouched();
  }
}
