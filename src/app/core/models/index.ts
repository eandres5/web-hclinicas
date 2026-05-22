// ── API Response wrapper ───────────────────────────────────────────────────
export interface ApiResponse<T> {
  exitoso: boolean;
  mensaje: string;
  data: T;
  error?: string;
  timestamp?: string;
}

export interface PageResponse<T> {
  contenido: T[];
  paginaActual: number;
  totalPaginas: number;
  totalElementos: number;
  tamanioPagina: number;
  primera: boolean;
  ultima: boolean;
}

// ── Auth ──────────────────────────────────────────────────────────────────
export interface LoginRequest {
  correo: string;
  contrasena: string;
}

export interface LoginResponse {
  token: string;
  tipo: string;
  expiracionMs: number;
  usuarioId: number;
  nombreCompleto: string;
  correo: string;
  rol: string;
}

export interface UsuarioSesion {
  usuarioId: number;
  nombreCompleto: string;
  correo: string;
  rol: string;
  token: string;
}

// ── Rol ───────────────────────────────────────────────────────────────────
export interface Rol {
  id: number;
  nombre: string;
  descripcion: string;
}

// ── Usuario ───────────────────────────────────────────────────────────────
export type EstadoUsuario = 'ACTIVO' | 'INACTIVO' | 'ELIMINADO';

export interface Usuario {
  id: number;
  nombres: string;
  apellidos: string;
  nombreCompleto: string;
  cedula?: string;
  correo: string;
  telefono?: string;
  rol: string;
  estado: EstadoUsuario;
  fechaCreacion?: string;
  fechaActualizacion?: string;
  creadoPor?: string;
}

export interface CrearUsuarioRequest {
  nombres: string;
  apellidos: string;
  cedula?: string;
  correo: string;
  contrasena: string;
  telefono?: string;
  rolId: number;
}

export interface ActualizarUsuarioRequest {
  nombres: string;
  apellidos: string;
  cedula?: string;
  correo: string;
  contrasena?: string;
  telefono?: string;
  rolId: number;
}

// ── Auditoría ─────────────────────────────────────────────────────────────
export interface Auditoria {
  id: number;
  usuarioCorreo: string;
  nombreUsuario: string;
  accion: string;
  modulo: string;
  descripcion: string;
  ipOrigen: string;
  fechaAccion: string;
  exitoso: boolean;
  detalleError?: string;
}

// ── Menu ──────────────────────────────────────────────────────────────────
export interface MenuItem {
  label: string;
  icon: string;
  route?: string;
  roles?: string[];
  children?: MenuItem[];
  badge?: string;
}
