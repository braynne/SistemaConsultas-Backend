import { Hono } from 'hono';
import type { RegistroRecursoFisicoRequest, UpdateRecursoFisicoRequest } from '../dto';
import { registroRecursoFisicoSchema, updateRecursoFisicoSchema } from '../dto';
import { authMiddleware } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { recursoFisicoService } from '../services/recurso-fisico.service';
import type { AppEnv } from '../types/context';
import { parseId } from '../utils/http-error';

export const recursoFisicoController = new Hono<AppEnv>();

recursoFisicoController.use('*', authMiddleware);

recursoFisicoController.post(
  '/',
  validate('json', registroRecursoFisicoSchema),
  async (c) => {
    const body = c.req.valid('json') as RegistroRecursoFisicoRequest;
    return c.json(await recursoFisicoService.registrarRecursoFisico(body), 201);
  },
);

recursoFisicoController.get('/', async (c) => {
  return c.json(await recursoFisicoService.listarRecursosFisicos());
});

recursoFisicoController.get('/:id', async (c) => {
  return c.json(
    await recursoFisicoService.obtenerRecursoFisicoPorId(parseId(c.req.param('id'))),
  );
});

recursoFisicoController.put(
  '/:id',
  validate('json', updateRecursoFisicoSchema),
  async (c) => {
    const body = c.req.valid('json') as UpdateRecursoFisicoRequest;
    return c.json(
      await recursoFisicoService.actualizarRecursoFisico(parseId(c.req.param('id')), body),
    );
  },
);

recursoFisicoController.delete('/:id', async (c) => {
  await recursoFisicoService.eliminarRecursoFisico(parseId(c.req.param('id')));
  return c.body(null, 204);
});
