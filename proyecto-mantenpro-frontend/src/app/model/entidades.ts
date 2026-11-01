export interface Ref {
    id: number;
}

export interface TipoMaquina {
    id?: number;
    nombre: string;
    descripcion: string | null;
}

export interface Maquina {
    id?: number;
    nombre: string;
    modelo: string;
    numeroSerie: string;
    fechaCompra: string | null;
    estado: string;
    tipoMaquina: TipoMaquina;
}
export type MaquinaPayload = Omit<Maquina, 'tipoMaquina'> & { tipoMaquina: Ref };

export interface Tecnico {
    id?: number;
    nombre: string;
    especialidad: string;
    telefono: string | null;
}

export interface Proveedor {
    id?: number;
    nombre: string;
    contacto: string | null;
    telefono: string | null;
    email: string | null;
}

export interface Repuesto {
    id?: number;
    nombre: string;
    codigo: string;
    stock: number;
    precioUnitario: number;
    proveedor: Proveedor;
}
export type RepuestoPayload = Omit<Repuesto, 'proveedor'> & { proveedor: Ref };

export interface OrdenMantenimiento {
    id?: number;
    tipo: string;
    descripcion: string;
    fechaProgramada: string;
    fechaRealizada: string | null;
    estado: string;
    maquina: Maquina;
    tecnico: Tecnico;
}
export type OrdenPayload = Omit<OrdenMantenimiento, 'maquina' | 'tecnico'> & {
    maquina: Ref;
    tecnico: Ref;
};

/** Catálogos usados por los selects de los formularios */
export const ESTADOS_MAQUINA = ['Operativa', 'En mantenimiento', 'Fuera de servicio'];
export const TIPOS_ORDEN = ['Preventivo', 'Correctivo'];
export const ESTADOS_ORDEN = ['Pendiente', 'En proceso', 'Completada', 'Cancelada'];

export type RolUsuario = 'USER' | 'ADMIN';
export const ROLES_USUARIO: RolUsuario[] = ['USER', 'ADMIN'];

export interface Usuario {
    id?: number;
    nombre: string;
    email: string;
    role: RolUsuario;
}
/** El backend nunca devuelve la contraseña. Es obligatoria al crear y opcional al editar */
export interface UsuarioPayload {
    nombre: string;
    email: string;
    password?: string;
    role: RolUsuario;
}

export interface Comentario {
    id?: number;
    texto: string;
    fechaHora: string;
    orden: OrdenMantenimiento;
    usuario: Usuario;
}
export interface ComentarioPayload {
    id?: number;
    texto: string;
    fechaHora: string;
    orden: Ref;
    usuario: Ref;
}

export interface OrdenRepuesto {
    id?: number;
    cantidad: number;
    orden: OrdenMantenimiento;
    repuesto: Repuesto;
}
export interface OrdenRepuestoPayload {
    id?: number;
    cantidad: number;
    orden: Ref;
    repuesto: Ref;
}
