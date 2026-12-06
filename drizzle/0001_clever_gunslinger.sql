CREATE INDEX "bloques_sede_id_idx" ON "bloques" USING btree ("sede_id");--> statement-breakpoint
CREATE INDEX "comentarios_autor_id_idx" ON "comentarios" USING btree ("autor_id");--> statement-breakpoint
CREATE INDEX "comentarios_solicitud_id_idx" ON "comentarios" USING btree ("solicitud_id");--> statement-breakpoint
CREATE INDEX "eventos_solicitud_solicitud_id_idx" ON "eventos_solicitud" USING btree ("solicitud_id");--> statement-breakpoint
CREATE INDEX "eventos_solicitud_usuario_id_idx" ON "eventos_solicitud" USING btree ("usuario_id");--> statement-breakpoint
CREATE INDEX "notificaciones_remitente_id_idx" ON "notificaciones" USING btree ("remitente_id");--> statement-breakpoint
CREATE INDEX "notificaciones_destinatario_id_idx" ON "notificaciones" USING btree ("destinatario_id");--> statement-breakpoint
CREATE INDEX "notificaciones_solicitud_consulta_id_idx" ON "notificaciones" USING btree ("solicitud_consulta_id");--> statement-breakpoint
CREATE INDEX "password_reset_tokens_usuario_id_idx" ON "password_reset_tokens" USING btree ("usuario_id");--> statement-breakpoint
CREATE INDEX "recursos_fisicos_bloque_id_idx" ON "recursos_fisicos" USING btree ("bloque_id");--> statement-breakpoint
CREATE INDEX "solicitudes_consultas_estudiante_id_idx" ON "solicitudes_consultas" USING btree ("estudiante_id");--> statement-breakpoint
CREATE INDEX "solicitudes_consultas_docente_id_idx" ON "solicitudes_consultas" USING btree ("docente_id");--> statement-breakpoint
CREATE INDEX "solicitudes_consultas_modulo_id_idx" ON "solicitudes_consultas" USING btree ("modulo_id");--> statement-breakpoint
CREATE INDEX "solicitudes_consultas_recurso_fisico_id_idx" ON "solicitudes_consultas" USING btree ("recurso_fisico_id");--> statement-breakpoint
CREATE INDEX "usuarios_programa_id_idx" ON "usuarios" USING btree ("programa_id");