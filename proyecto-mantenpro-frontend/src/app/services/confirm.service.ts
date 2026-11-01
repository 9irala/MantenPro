import { Service, signal } from '@angular/core';

export interface ConfirmData {
    titulo: string;
    mensaje: string;
    textoConfirmar: string;
}

/** Abre un diálogo de confirmación y devuelve una promesa con la respuesta */
@Service()
export class ConfirmService {
    readonly datos = signal<ConfirmData | null>(null);
    private resolver: ((valor: boolean) => void) | null = null;

    confirmar(mensaje: string, titulo = 'Confirmar acción', textoConfirmar = 'Eliminar'): Promise<boolean> {
        this.datos.set({ titulo, mensaje, textoConfirmar });
        return new Promise(resolve => (this.resolver = resolve));
    }

    responder(valor: boolean) {
        this.datos.set(null);
        this.resolver?.(valor);
        this.resolver = null;
    }
}
