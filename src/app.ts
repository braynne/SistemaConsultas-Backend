import { Hono } from 'hono';
import { corsMiddleware } from './config/cors';
import { authController } from './controllers/auth.controller';
import { bloqueController } from './controllers/bloque.controller';
import { comentarioController } from './controllers/comentario.controller';
import { moduloController } from './controllers/modulo.controller';
import { notificacionController } from './controllers/notificacion.controller';
import { programaController } from './controllers/programa.controller';
import { recursoFisicoController } from './controllers/recurso-fisico.controller';
import { sedeController } from './controllers/sede.controller';
import { solicitudController } from './controllers/solicitud.controller';
import { usuarioController } from './controllers/usuario.controller';
import { errorHandler } from './middleware/error-handler';
import type { AppEnv } from './types/context';
import { nowIsoLocal } from './utils/date';

const app = new Hono<AppEnv>();

app.use('*', corsMiddleware);
app.onError(errorHandler);

app.notFound((c) =>
  c.json(
    {
      timestamp: nowIsoLocal(),
      status: 404,
      error: 'Not Found',
      message: 'Recurso no encontrado.',
      errors: null,
    },
    404,
  ),
);

app.get('/', (c) => c.text('Sistema de Gestión de Consultas Académicas API'));

app.route('/auth', authController);
app.route('/usuarios', usuarioController);
app.route('/programas', programaController);
app.route('/modulos', moduloController);
app.route('/sedes', sedeController);
app.route('/bloques', bloqueController);
app.route('/recursos-fisicos', recursoFisicoController);
app.route('/solicitudes-consultas', solicitudController);
app.route('/comentarios', comentarioController);
app.route('/notificaciones', notificacionController);

export { app };
export default app;
