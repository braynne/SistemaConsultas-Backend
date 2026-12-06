import { Hono } from 'hono';
import type { RegistroBloqueRequest, UpdateBloqueRequest } from '../dto';
import { registroBloqueSchema, updateBloqueSchema } from '../dto';
import { authMiddleware } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { bloqueService } from '../services/bloque.service';
import type { AppEnv } from '../types/context';
import { parseId } from '../utils/http-error';

export const bloqueController = new Hono<AppEnv>();

bloqueController.use('*', authMiddleware);

bloqueController.post('/', validate('json', registroBloqueSchema), async (c) => {
  const body = c.req.valid('json') as RegistroBloqueRequest;
  return c.json(await bloqueService.registrarBloque(body), 201);
});

bloqueController.get('/', async (c) => {
  return c.json(await bloqueService.listarBloques());
});

bloqueController.get('/:id', async (c) => {
  return c.json(await bloqueService.obtenerBloquePorId(parseId(c.req.param('id'))));
});

bloqueController.put('/:id', validate('json', updateBloqueSchema), async (c) => {
  const body = c.req.valid('json') as UpdateBloqueRequest;
  return c.json(await bloqueService.actualizarBloque(parseId(c.req.param('id')), body));
});

bloqueController.delete('/:id', async (c) => {
  await bloqueService.eliminarBloque(parseId(c.req.param('id')));
  return c.body(null, 204);
});
