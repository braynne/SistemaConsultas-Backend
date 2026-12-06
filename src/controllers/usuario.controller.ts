import { Hono } from 'hono';
import type { RegistroUsuarioRequest, UpdateUsuarioRequest } from '../dto';
import { registroUsuarioSchema, updateUsuarioSchema } from '../dto';
import { authMiddleware } from '../middleware/auth';
import { requireRoles } from '../middleware/roles';
import { validate } from '../middleware/validate';
import { usuarioService } from '../services/usuario.service';
import type { AppEnv } from '../types/context';
import { parseId } from '../utils/http-error';

export const usuarioController = new Hono<AppEnv>();

usuarioController.get(
  '/',
  authMiddleware,
  async (c) => {
    return c.json(await usuarioService.listarUsuarios(c.get('user')));
  },
);

usuarioController.get(
  '/:id',
  authMiddleware,
  async (c) => {
    return c.json(await usuarioService.obtenerUsuarioPorId(parseId(c.req.param('id')), c.get('user')));
  },
);

usuarioController.post(
  '/',
  authMiddleware,
  requireRoles('ADMINISTRADOR'),
  validate('json', registroUsuarioSchema),
  async (c) => {
    const body = c.req.valid('json') as RegistroUsuarioRequest;
    return c.json(await usuarioService.crearUsuario(body), 201);
  },
);

usuarioController.put(
  '/:id',
  authMiddleware,
  requireRoles('ADMINISTRADOR'),
  validate('json', updateUsuarioSchema),
  async (c) => {
    const body = c.req.valid('json') as UpdateUsuarioRequest;
    return c.json(await usuarioService.actualizarUsuario(parseId(c.req.param('id')), body));
  },
);

usuarioController.delete(
  '/:id',
  authMiddleware,
  requireRoles('ADMINISTRADOR'),
  async (c) => {
    await usuarioService.eliminarUsuario(parseId(c.req.param('id')));
    return c.body(null, 204);
  },
);
