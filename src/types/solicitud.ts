export interface Solicitud {
  id: number;
  folio: string;
  unidad_id: string;
  usuario_id: string;
  tipo: string;

  estatus_id: string;

  fecha_solicitud: string;
  fecha_autorizacion: string | null;
  fecha_cancelacion: string | null;

  litros_autorizados: string;

  unidad_placa: string;

  // relaciones
  unidad: Unidad;
  usuario: Usuario;
  estatus: Estatus;
  rutas: RutaSolicitud[];
  creador: Creador;
}

export interface Usuario {
  id: number;
  nombre: string;
  usuario: string;
  correo: string;
  telefono: string;
  tipo: string;
  estado: string;
}
export interface Estatus {
  id: number;
  clave: string;
  descripcion: string;
  color: string;
}
export interface Estatus {
  id: number;
  clave: string;
  descripcion: string;
  color: string;
}
export interface Unidad {
  id_unidad: string;
  placas: string;
  modelo: string;
  tipo_motor: string;
  no_economico: string;
  kms_actuales: string;
}
export interface Ruta {
  id_ruta: string;
  desc_ruta: string;
  kms_ruta: string;
}
export interface RutaPivot {
  solicitud_id: string;
  ruta_id: string;
}
export interface RutaSolicitud extends Ruta {
  pivot: RutaPivot;
}
export interface Creador {
  id: number;
  nombre: string;
  usuario: string;
  contrasenia: string;
  tipo: string;
  estado: string;
  direccion: string;
  correo: string;
  telefono: string;
  password_mail: string | null;
  isDelete: number | null;
  first_login: string;
}

export interface Evidencia {
  id: number;
  solicitud_id: string;
  tipo: string;
  url: string;
  orden: string;
  created_at: string;
  updated_at: string;
}

export interface ResumenOperador {
  litros_total: number;
  solicitudes_total: number;
}
