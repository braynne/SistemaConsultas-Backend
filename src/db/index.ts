import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import { env } from "../config/env.js";
import * as schema from "./schema.js";

export const pool = new Pool({
	connectionString: env.DATABASE_URL,
	max: env.PG_POOL_MAX,
	idleTimeoutMillis: 30_000,
	connectionTimeoutMillis: 10_000,
});

// Neon y otros PostgreSQL cierran conexiones inactivas: sin este manejador,
// el evento "error" del pool se propaga y tumba el proceso.
pool.on("error", (error) => {
	console.error("[PG POOL] Error en una conexión inactiva:", error);
});

export const db = drizzle(pool, { schema });
