import { Hono } from 'hono';
import type { RegistroModuloRequest, UpdateModuloRequest } from '../dto';
import { registroModuloSchema, updateModuloSchema } from '../dto';
import { authMiddleware } from '../middleware/auth';
import { requireRoles } from '../middleware/roles';
import { validate } from '../middleware/validate';
import { moduloService } from '../services/modulo.service';
import type { AppEnv } from '../types/context';
import { parseId } from '../utils/http-error';

export const moduloController = new Hono<AppEnv>();

moduloController.use('*', authMiddleware);

moduloController.get('/', async (c) => {
  return c.json(await moduloService.listarModulos());
});

moduloController.get('/:id', async (c) => {
  return c.json(await moduloService.obtenerModuloPorId(parseId(c.req.param('id'))));
});

moduloController.post(
  '/',
  authMiddleware,
  requireRoles('ADMINISTRADOR'),
  validate('json', registroModuloSchema),
  async (c) => {
    const body = c.req.valid('json') as RegistroModuloRequest;
    return c.json(await moduloService.registrar(body), 201);
  },
);

moduloController.put(
  '/:id',
  authMiddleware,
  requireRoles('ADMINISTRADOR'),
  validate('json', updateModuloSchema),
  async (c) => {
    const body = c.req.valid('json') as UpdateModuloRequest;
    return c.json(await moduloService.actualizarModulo(parseId(c.req.param('id')), body));
  },
);

moduloController.delete(
  '/:id',
  authMiddleware,
  requireRoles('ADMINISTRADOR'),
  async (c) => {
    await moduloService.eliminarModulo(parseId(c.req.param('id')));
    return c.body(null, 204);
  },
);
