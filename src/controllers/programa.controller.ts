import { Hono } from 'hono';
import type { RegistroProgramaRequest, UpdateProgramaRequest } from '../dto';
import { registroProgramaSchema, updateProgramaSchema } from '../dto';
import { authMiddleware } from '../middleware/auth';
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

programaController.post('/', validate('json', registroProgramaSchema), async (c) => {
  const body = c.req.valid('json') as RegistroProgramaRequest;
  return c.json(await programaService.registrarPrograma(body), 201);
});

programaController.put('/:id', validate('json', updateProgramaSchema), async (c) => {
  const body = c.req.valid('json') as UpdateProgramaRequest;
  return c.json(await programaService.actualizarPrograma(parseId(c.req.param('id')), body));
});

programaController.delete('/:id', async (c) => {
  await programaService.eliminarPrograma(parseId(c.req.param('id')));
  return c.body(null, 204);
});
