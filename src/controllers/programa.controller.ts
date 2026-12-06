import { Hono } from 'hono';
import type { RegistroProgramaRequest, UpdateProgramaRequest } from '../dto';
import { registroProgramaSchema, updateProgramaSchema } from '../dto';
import { authMiddleware } from '../middleware/auth';
import { requireRoles } from '../middleware/roles';
import { validate } from '../middleware/validate';
import { programaService } from '../services/programa.service';
import type { AppEnv } from '../types/context';
import { parseId } from '../utils/http-error';

export const programaController = new Hono<AppEnv>();

programaController.get('/', async (c) => {
  return c.json(await programaService.listarProgramas());
});

programaController.use('*', authMiddleware);

programaController.get('/:id', async (c) => {
  return c.json(await programaService.obtenerProgramaPorId(parseId(c.req.param('id'))));
});

programaController.post(
  '/',
  authMiddleware,
  requireRoles('ADMINISTRADOR'),
  validate('json', registroProgramaSchema),
  async (c) => {
    const body = c.req.valid('json') as RegistroProgramaRequest;
    return c.json(await programaService.registrarPrograma(body), 201);
  },
);

programaController.put(
  '/:id',
  authMiddleware,
  requireRoles('ADMINISTRADOR'),
  validate('json', updateProgramaSchema),
  async (c) => {
    const body = c.req.valid('json') as UpdateProgramaRequest;
    return c.json(await programaService.actualizarPrograma(parseId(c.req.param('id')), body));
  },
);

programaController.delete(
  '/:id',
  authMiddleware,
  requireRoles('ADMINISTRADOR'),
  async (c) => {
    await programaService.eliminarPrograma(parseId(c.req.param('id')));
    return c.body(null, 204);
  },
);
