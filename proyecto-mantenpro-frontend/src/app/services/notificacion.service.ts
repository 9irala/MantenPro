import { Service, signal } from '@angular/core';

export interface Notificacion {
    id: number;
    tipo: 'success' | 'danger' | 'warning' | 'info';
    mensaje: string;
}

/** Mensajes de retroalimentación (toasts) para el usuario */
@Service()
export class NotificacionService {
    private contador = 0;
    readonly notificaciones = signal<Notificacion[]>([]);

    exito(mensaje: string) { this.mostrar('success', mensaje); }
    error(mensaje: string) { this.mostrar('danger', mensaje, 6000); }
    aviso(mensaje: string) { this.mostrar('warning', mensaje); }
    info(mensaje: string) { this.mostrar('info', mensaje); }

    cerrar(id: number) {
        this.notificaciones.update(lista => lista.filter(n => n.id !== id));
    }

    private mostrar(tipo: Notificacion['tipo'], mensaje: string, duracion = 4000) {
        const id = ++this.contador;
        this.notificaciones.update(lista => [...lista, { id, tipo, mensaje }]);
        setTimeout(() => this.cerrar(id), duracion);
    }
}
