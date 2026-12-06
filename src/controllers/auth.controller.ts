import { Hono } from 'hono';
import type {
  ForgotPasswordRequest,
  LoginRequest,
  RegistroUsuarioRequest,
  ResetPasswordRequest,
} from '../dto';
import {
  forgotPasswordSchema,
  loginSchema,
  registroUsuarioSchema,
  resetPasswordSchema,
} from '../dto';
import { validate } from '../middleware/validate';
import { authService } from '../services/auth.service';
import type { AppEnv } from '../types/context';

export const authController = new Hono<AppEnv>();

authController.post(
  '/register',
  validate('json', registroUsuarioSchema),
  async (c) => {
    const body = c.req.valid('json') as RegistroUsuarioRequest;
    await authService.registrar(body);
    return c.text('Usuario registrado correctamente.', 201);
  },
);

authController.post('/login', validate('json', loginSchema), async (c) => {
  const body = c.req.valid('json') as LoginRequest;
  return c.json(await authService.login(body));
});

authController.post(
  '/forgot-password',
  validate('json', forgotPasswordSchema),
  async (c) => {
    const body = c.req.valid('json') as ForgotPasswordRequest;
    await authService.forgotPassword(body);
    return c.text('Se ha generado un token de recuperación.', 200);
  },
);

authController.post(
  '/reset-password',
  validate('json', resetPasswordSchema),
  async (c) => {
    const body = c.req.valid('json') as ResetPasswordRequest;
    await authService.resetPassword(body);
    return c.text('Contraseña actualizada correctamente.', 200);
  },
);
