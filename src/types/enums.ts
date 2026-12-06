export const ROLES = ['ADMINISTRADOR', 'DOCENTE', 'ESTUDIANTE'] as const;
export const ESTADOS_SOLICITUD = [
  'PENDIENTE',
  'RECHAZADA',
  'EN_PROCESO',
  'RESUELTA',
  'CANCELADA',
] as const;
export const PRIORIDADES_SOLICITUD = ['ALTA', 'MEDIA', 'BAJA'] as const;
export const TIPOS_RECURSO_FISICO = ['SALON', 'LABORATORIO', 'AUDITORIO'] as const;
export const TIPOS_NOTIFICACION = [
  'NUEVA_SOLICITUD',
  'CAMBIO_ESTADO',
  'REASIGNACION',
  'ASIGNACION_RECURSO',
  'CAMBIO_AGENDAMIENTO',
  'CANCELACION',
  'COMENTARIO',
] as const;
export const TIPOS_EVENTO = [
  'CREACION',
  'RECHAZO',
  'CAMBIO_ESTADO',
  'CANCELACION',
  'ASIGNACION_RECURSO',
  'REASIGNACION_DOCENTE',
  'COMENTARIO',
  'CAMBIO_AGENDAMIENTO',
] as const;

export type Rol = (typeof ROLES)[number];
export type EstadoSolicitud = (typeof ESTADOS_SOLICITUD)[number];
export type PrioridadSolicitud = (typeof PRIORIDADES_SOLICITUD)[number];
export type TipoRecursoFisico = (typeof TIPOS_RECURSO_FISICO)[number];
export type TipoNotificacion = (typeof TIPOS_NOTIFICACION)[number];
export type TipoEvento = (typeof TIPOS_EVENTO)[number];
