import { Hono } from 'hono';
import type { UpdateUsuarioRequest } from '../dto';
import { updateUsuarioSchema } from '../dto';
import { authMiddleware } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { usuarioService } from '../services/usuario.service';
import type { AppEnv } from '../types/context';
import { parseId } from '../utils/http-error';

export const usuarioController = new Hono<AppEnv>();

usuarioController.use('*', authMiddleware);

usuarioController.get('/', async (c) => {
  return c.json(await usuarioService.listarUsuarios());
});

usuarioController.get('/:id', async (c) => {
  return c.json(await usuarioService.obtenerUsuarioPorId(parseId(c.req.param('id'))));
});

usuarioController.put('/:id', validate('json', updateUsuarioSchema), async (c) => {
  const body = c.req.valid('json') as UpdateUsuarioRequest;
  return c.json(await usuarioService.actualizarUsuario(parseId(c.req.param('id')), body));
});

usuarioController.delete('/:id', async (c) => {
  await usuarioService.eliminarUsuario(parseId(c.req.param('id')));
  return c.body(null, 204);
});
