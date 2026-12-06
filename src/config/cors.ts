import { cors } from 'hono/cors';
import { env } from './env';

export const corsMiddleware = cors({
  origin: (origin) => {
    if (env.CORS_ORIGIN === '*' || !env.CORS_ORIGIN) {
      return origin ?? '*';
    }
    return env.CORS_ORIGIN;
  },
  allowMethods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowHeaders: ['Content-Type', 'Authorization'],
  exposeHeaders: ['Content-Length'],
  credentials: true,
  maxAge: 600,
});
