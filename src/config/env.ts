import 'dotenv/config';

function required(name: string, fallback?: string): string {
  const value = process.env[name] ?? fallback;
  if (value === undefined) {
    throw new Error(`Falta la variable de entorno ${name}. Revisa tu archivo .env`);
  }
  return value;
}

export const env = {
  PORT: Number(process.env.PORT ?? 8080),
  DATABASE_URL: required('DATABASE_URL'),
  JWT_SECRET: required('JWT_SECRET'),
  JWT_EXPIRATION_MINUTES: Number(process.env.JWT_EXPIRATION_MINUTES ?? 30),
  CORS_ORIGIN: process.env.CORS_ORIGIN ?? '*',
};
