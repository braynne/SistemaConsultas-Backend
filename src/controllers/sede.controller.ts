import { Hono } from 'hono';
import type { RegistroSedeRequest, UpdateSedeRequest } from '../dto';
import { registroSedeSchema, updateSedeSchema } from '../dto';
import { authMiddleware } from '../middleware/auth';
import { requireRoles } from '../middleware/roles';
import { validate } from '../middleware/validate';
import { sedeService } from '../services/sede.service';
import type { AppEnv } from '../types/context';
import { parseId } from '../utils/http-error';

export const sedeController = new Hono<AppEnv>();

sedeController.use('*', authMiddleware);

sedeController.get('/', async (c) => {
  return c.json(await sedeService.listarSedes());
});

sedeController.get('/:id', async (c) => {
  return c.json(await sedeService.obtenerSedePorId(parseId(c.req.param('id'))));
});

sedeController.post(
  '/',
  authMiddleware,
  requireRoles('ADMINISTRADOR'),
  validate('json', registroSedeSchema),
  async (c) => {
    const body = c.req.valid('json') as RegistroSedeRequest;
    return c.json(await sedeService.registrarSede(body), 201);
  },
);

sedeController.put(
  '/:id',
  authMiddleware,
  requireRoles('ADMINISTRADOR'),
  validate('json', updateSedeSchema),
  async (c) => {
    const body = c.req.valid('json') as UpdateSedeRequest;
    return c.json(await sedeService.actualizarSede(parseId(c.req.param('id')), body));
  },
);

sedeController.delete(
  '/:id',
  authMiddleware,
  requireRoles('ADMINISTRADOR'),
  async (c) => {
    await sedeService.eliminarSede(parseId(c.req.param('id')));
    return c.body(null, 204);
  },
);
