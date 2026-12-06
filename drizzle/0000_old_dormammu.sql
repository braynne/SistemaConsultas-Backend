CREATE TYPE "public"."estado_solicitud" AS ENUM('PENDIENTE', 'RECHAZADA', 'EN_PROCESO', 'RESUELTA', 'CANCELADA');--> statement-breakpoint
CREATE TYPE "public"."prioridad_solicitud" AS ENUM('ALTA', 'MEDIA', 'BAJA');--> statement-breakpoint
CREATE TYPE "public"."rol" AS ENUM('ADMINISTRADOR', 'DOCENTE', 'ESTUDIANTE');--> statement-breakpoint
CREATE TYPE "public"."tipo_evento" AS ENUM('CREACION', 'RECHAZO', 'CAMBIO_ESTADO', 'CANCELACION', 'ASIGNACION_RECURSO', 'REASIGNACION_DOCENTE', 'COMENTARIO', 'CAMBIO_AGENDAMIENTO');--> statement-breakpoint
CREATE TYPE "public"."tipo_notificacion" AS ENUM('NUEVA_SOLICITUD', 'CAMBIO_ESTADO', 'REASIGNACION', 'ASIGNACION_RECURSO', 'CAMBIO_AGENDAMIENTO', 'CANCELACION', 'COMENTARIO');--> statement-breakpoint
CREATE TYPE "public"."tipo_recurso_fisico" AS ENUM('SALON', 'LABORATORIO', 'AUDITORIO');--> statement-breakpoint
CREATE TABLE "bloques" (
	"id" bigserial PRIMARY KEY NOT NULL,
	"nombre" varchar(255) NOT NULL,
	"activo" boolean DEFAULT true NOT NULL,
	"sede_id" bigint NOT NULL
);
--> statement-breakpoint
CREATE TABLE "comentarios" (
	"id" bigserial PRIMARY KEY NOT NULL,
	"contenido" text NOT NULL,
	"fecha_creacion" timestamp DEFAULT now() NOT NULL,
	"editado" boolean DEFAULT false NOT NULL,
	"autor_id" bigint NOT NULL,
	"solicitud_id" bigint NOT NULL
);
--> statement-breakpoint
CREATE TABLE "eventos_solicitud" (
	"id" bigserial PRIMARY KEY NOT NULL,
	"solicitud_id" bigint NOT NULL,
	"usuario_id" bigint NOT NULL,
	"tipo_evento" "tipo_evento" NOT NULL,
	"descripcion" varchar(255) DEFAULT '' NOT NULL,
	"fecha_evento" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "modulos" (
	"id" bigserial PRIMARY KEY NOT NULL,
	"nombre" varchar(150) NOT NULL,
	"descripcion" varchar(500) DEFAULT '' NOT NULL,
	"activo" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE TABLE "notificaciones" (
	"id" bigserial PRIMARY KEY NOT NULL,
	"remitente_id" bigint NOT NULL,
	"destinatario_id" bigint NOT NULL,
	"solicitud_consulta_id" bigint NOT NULL,
	"tipo" "tipo_notificacion" NOT NULL,
	"titulo" varchar(255) NOT NULL,
	"mensaje" varchar(255) NOT NULL,
	"leida" boolean NOT NULL,
	"fecha_creacion" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "password_reset_tokens" (
	"id" bigserial PRIMARY KEY NOT NULL,
	"token" varchar(255) NOT NULL,
	"usuario_id" bigint NOT NULL,
	"fecha_expiracion" timestamp NOT NULL,
	"utilizado" boolean DEFAULT false NOT NULL,
	CONSTRAINT "password_reset_tokens_token_unique" UNIQUE("token")
);
--> statement-breakpoint
CREATE TABLE "programas_academicos" (
	"id" bigserial PRIMARY KEY NOT NULL,
	"nombre" varchar(150) NOT NULL,
	"activo" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE TABLE "recursos_fisicos" (
	"id" bigserial PRIMARY KEY NOT NULL,
	"nombre" varchar(255) NOT NULL,
	"tipo" "tipo_recurso_fisico" DEFAULT 'SALON' NOT NULL,
	"activo" boolean DEFAULT true NOT NULL,
	"bloque_id" bigint NOT NULL
);
--> statement-breakpoint
CREATE TABLE "sedes" (
	"id" bigserial PRIMARY KEY NOT NULL,
	"nombre" varchar(100) NOT NULL,
	"activo" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE TABLE "solicitudes_consultas" (
	"id" bigserial PRIMARY KEY NOT NULL,
	"numero_consulta" varchar(30) NOT NULL,
	"estado" "estado_solicitud" DEFAULT 'PENDIENTE' NOT NULL,
	"prioridad" "prioridad_solicitud" DEFAULT 'MEDIA' NOT NULL,
	"asunto" varchar(200) NOT NULL,
	"descripcion" text NOT NULL,
	"fecha_creacion" timestamp DEFAULT now() NOT NULL,
	"fecha_consulta" date NOT NULL,
	"hora_consulta" time NOT NULL,
	"estudiante_id" bigint NOT NULL,
	"docente_id" bigint NOT NULL,
	"modulo_id" bigint NOT NULL,
	"recurso_fisico_id" bigint,
	CONSTRAINT "solicitudes_consultas_numero_consulta_unique" UNIQUE("numero_consulta")
);
--> statement-breakpoint
CREATE TABLE "usuarios" (
	"id" bigserial PRIMARY KEY NOT NULL,
	"identificacion" varchar(20) NOT NULL,
	"nombre" varchar(100) NOT NULL,
	"apellido" varchar(100) NOT NULL,
	"correo" varchar(150) NOT NULL,
	"password" varchar(255) NOT NULL,
	"rol" "rol" DEFAULT 'ESTUDIANTE' NOT NULL,
	"programa_id" bigint,
	"activo" boolean DEFAULT true NOT NULL,
	"fecha_creacion" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "usuarios_identificacion_unique" UNIQUE("identificacion"),
	CONSTRAINT "usuarios_correo_unique" UNIQUE("correo")
);
--> statement-breakpoint
ALTER TABLE "bloques" ADD CONSTRAINT "bloques_sede_id_sedes_id_fk" FOREIGN KEY ("sede_id") REFERENCES "public"."sedes"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "comentarios" ADD CONSTRAINT "comentarios_autor_id_usuarios_id_fk" FOREIGN KEY ("autor_id") REFERENCES "public"."usuarios"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "comentarios" ADD CONSTRAINT "comentarios_solicitud_id_solicitudes_consultas_id_fk" FOREIGN KEY ("solicitud_id") REFERENCES "public"."solicitudes_consultas"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "eventos_solicitud" ADD CONSTRAINT "eventos_solicitud_solicitud_id_solicitudes_consultas_id_fk" FOREIGN KEY ("solicitud_id") REFERENCES "public"."solicitudes_consultas"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "eventos_solicitud" ADD CONSTRAINT "eventos_solicitud_usuario_id_usuarios_id_fk" FOREIGN KEY ("usuario_id") REFERENCES "public"."usuarios"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "notificaciones" ADD CONSTRAINT "notificaciones_remitente_id_usuarios_id_fk" FOREIGN KEY ("remitente_id") REFERENCES "public"."usuarios"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "notificaciones" ADD CONSTRAINT "notificaciones_destinatario_id_usuarios_id_fk" FOREIGN KEY ("destinatario_id") REFERENCES "public"."usuarios"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "notificaciones" ADD CONSTRAINT "notificaciones_solicitud_consulta_id_solicitudes_consultas_id_fk" FOREIGN KEY ("solicitud_consulta_id") REFERENCES "public"."solicitudes_consultas"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "password_reset_tokens" ADD CONSTRAINT "password_reset_tokens_usuario_id_usuarios_id_fk" FOREIGN KEY ("usuario_id") REFERENCES "public"."usuarios"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "recursos_fisicos" ADD CONSTRAINT "recursos_fisicos_bloque_id_bloques_id_fk" FOREIGN KEY ("bloque_id") REFERENCES "public"."bloques"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "solicitudes_consultas" ADD CONSTRAINT "solicitudes_consultas_estudiante_id_usuarios_id_fk" FOREIGN KEY ("estudiante_id") REFERENCES "public"."usuarios"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "solicitudes_consultas" ADD CONSTRAINT "solicitudes_consultas_docente_id_usuarios_id_fk" FOREIGN KEY ("docente_id") REFERENCES "public"."usuarios"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "solicitudes_consultas" ADD CONSTRAINT "solicitudes_consultas_modulo_id_modulos_id_fk" FOREIGN KEY ("modulo_id") REFERENCES "public"."modulos"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "solicitudes_consultas" ADD CONSTRAINT "solicitudes_consultas_recurso_fisico_id_recursos_fisicos_id_fk" FOREIGN KEY ("recurso_fisico_id") REFERENCES "public"."recursos_fisicos"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "usuarios" ADD CONSTRAINT "usuarios_programa_id_programas_academicos_id_fk" FOREIGN KEY ("programa_id") REFERENCES "public"."programas_academicos"("id") ON DELETE no action ON UPDATE no action;