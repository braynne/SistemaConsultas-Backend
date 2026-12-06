import { createMiddleware } from 'hono/factory';
import { jwtVerify } from 'jose';
import { env } from '../config/env';
import { usuarioRepository } from '../repositories/usuario.repository';
import type { AppEnv, Usuario } from '../types/context';
import { UnauthorizedError } from '../utils/http-error';

const secret = new TextEncoder().encode(env.JWT_SECRET);

async function resolverUsuario(token: string): Promise<Usuario | null> {
  const { payload } = await jwtVerify(token, secret);
  const correo = payload.sub;
  if (!correo) {
    return null;
  }
  return usuarioRepository.findByCorreoActivo(correo);
}

export const authMiddleware = createMiddleware<AppEnv>(async (c, next) => {
  const header = c.req.header('Authorization');

  if (!header || !header.startsWith('Bearer ')) {
    throw new UnauthorizedError('No autenticado.');
  }

  try {
    const usuario = await resolverUsuario(header.slice(7));
    if (!usuario) {
      throw new Error('Usuario no encontrado');
    }
    c.set('user', usuario);
    c.set('correo', usuario.correo);
  } catch {
    throw new UnauthorizedError('Token inválido o expirado.');
  }

  await next();
});

export const optionalAuthMiddleware = createMiddleware<AppEnv>(async (c, next) => {
  const header = c.req.header('Authorization');

  if (header && header.startsWith('Bearer ')) {
    try {
      const usuario = await resolverUsuario(header.slice(7));
      if (usuario) {
        c.set('user', usuario);
        c.set('correo', usuario.correo);
      }
    } catch {
      // Token inválido en ruta pública: se ignora y continúa sin usuario.
    }
  }

  await next();
});
