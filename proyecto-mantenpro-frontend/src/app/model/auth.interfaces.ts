export interface LoginRequest {
    email: string;
    password: string;
}

/** Respuesta de POST /api/auth/login */
export interface AuthResponse {
    token: string;
    tipo: string;
    email: string;
}

export interface RegistroRequest {
    nombre: string;
    email: string;
    password: string;
}
