import { Component, input } from '@angular/core';
import { AbstractControl } from '@angular/forms';

/** Muestra el mensaje de validación de un campo de formulario */
@Component({
  selector: 'app-field-error',
  template: `
    @if (mensaje) {
      <div class="invalid-feedback d-block">{{ mensaje }}</div>
    }
  `,
})
export class FieldError {
  control = input.required<AbstractControl>();

  get mensaje(): string | null {
    const c = this.control();
    if (!c.errors || !(c.touched || c.dirty)) return null;

    const e = c.errors;
    if (e['required']) return 'Este campo es obligatorio.';
    if (e['email']) return 'Ingresa un correo electrónico válido.';
    if (e['minlength']) return `Debe tener al menos ${e['minlength'].requiredLength} caracteres.`;
    if (e['maxlength']) return `No puede superar los ${e['maxlength'].requiredLength} caracteres.`;
    if (e['min']) return `El valor mínimo es ${e['min'].min}.`;
    if (e['pattern']) return 'El formato no es válido.';
    if (e['server']) return e['server'];
    return 'Valor no válido.';
  }
}
