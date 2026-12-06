# Sistema de Gestión de Consultas Académicas — Backend (Hono + TypeScript)

Reescritura del backend original en **Kotlin + Spring Boot** usando **TypeScript**, **Hono**, **PostgreSQL (Neon)** y **Drizzle ORM**. Mantiene las mismas URLs, métodos HTTP, códigos de estado, reglas de negocio y estructura JSON de respuesta del proyecto original.

- Runtime Node.js con `@hono/node-server`.
- La app Hono (`src/app.ts`) es exportable y compatible con Cloudflare Workers (sin dependencias de APIs exclusivas de Node en la capa HTTP).
- Acceso a datos con `drizzle-orm/neon-http` y `@neondatabase/serverless`.

---

## 1. Requisitos

- Node.js 20 o superior (probado con Node 24).
- Una base de datos PostgreSQL en [Neon](https://neon.tech) (el driver `neon-http` requiere Neon).

---

## 2. Instalación

```bash
cd sistemaconsultas-hono
npm install
```

---

## 3. Variables de entorno

Copia el archivo de ejemplo y completa los valores:

```bash
cp .env.example .env
```

| Variable | Descripción |
|---|---|
| `PORT` | Puerto HTTP del servidor (por defecto `8080`). |
| `DATABASE_URL` | Cadena de conexión de Neon (`postgresql://...?sslmode=require`). |
| `JWT_SECRET` | Secreto para firmar los JWT. Usa una cadena larga y aleatoria. |
| `JWT_EXPIRATION_MINUTES` | Vigencia del token en minutos (por defecto `30`). |
| `CORS_ORIGIN` | Origen permitido (`*` replica el comportamiento original). |

---

## 4. Crear las tablas en Neon

1. Crea un proyecto/base de datos en Neon y copia su **Connection String** en `DATABASE_URL`.
2. Genera el SQL de migración a partir del esquema Drizzle:

   ```bash
   npm run db:generate
   ```

   Esto crea los archivos en `drizzle/`.

3. Aplica la migración a Neon:

   ```bash
   npm run db:migrate
   ```

   Alternativa rápida para desarrollo (sincroniza el esquema sin generar migraciones):

   ```bash
   npm run db:push
   ```

4. (Opcional) Explora la base de datos con Drizzle Studio:

   ```bash
   npm run db:studio
   ```

---

## 5. Levantar el servidor

Desarrollo con recarga en caliente:

```bash
npm run dev
```

Producción / ejecución simple:

```bash
npm start
```

Verificación de tipos:

```bash
npm run typecheck
```

La API queda disponible en `http://localhost:8080`.

---

## 6. Estructura del proyecto

```text
sistemaconsultas-hono/
├── drizzle/                 # Migraciones SQL generadas por Drizzle Kit
├── src/
│   ├── app.ts               # App Hono (exportable para Workers)
│   ├── index.ts             # Arranque con @hono/node-server
│   ├── config/              # env, CORS, JWT, BCrypt
│   ├── controllers/         # Rutas y endpoints
│   ├── db/                  # Conexión Neon y esquema Drizzle
│   ├── dto/                 # Esquemas Zod (validación)
│   ├── mappers/             # Entidad -> respuesta JSON
│   ├── middleware/          # auth, manejo global de errores, validación
│   ├── repositories/        # Acceso a datos con Drizzle
│   ├── services/            # Reglas de negocio
│   ├── types/               # Enums y tipos de contexto
│   └── utils/               # Fechas, generador de número de consulta, errores
├── drizzle.config.ts
├── .env.example
└── package.json
```

---

## 7. Endpoints

### Autenticación (`/auth`)

| Método | Ruta | Código | Descripción |
|---|---|---|---|
| POST | `/auth/register` | 201 | Registra un usuario. |
| POST | `/auth/login` | 200 | Autentica y devuelve JWT. |
| POST | `/auth/forgot-password` | 200 | Genera token de recuperación. |
| POST | `/auth/reset-password` | 200 | Restablece la contraseña. |

### Recursos

| Módulo | Endpoints |
|---|---|
| Usuarios | `GET /usuarios`, `GET /usuarios/{id}`, `PUT /usuarios/{id}`, `DELETE /usuarios/{id}` |
| Programas | `GET /programas` (público), `GET /programas/{id}`, `POST /programas`, `PUT /programas/{id}`, `DELETE /programas/{id}` |
| Módulos | `GET /modulos`, `GET /modulos/{id}`, `POST /modulos`, `PUT /modulos/{id}`, `DELETE /modulos/{id}` |
| Sedes | `GET /sedes`, `GET /sedes/{id}`, `POST /sedes`, `PUT /sedes/{id}`, `DELETE /sedes/{id}` |
| Bloques | `GET /bloques`, `GET /bloques/{id}`, `POST /bloques`, `PUT /bloques/{id}`, `DELETE /bloques/{id}` |
| Recursos físicos | `GET /recursos-fisicos`, `GET /recursos-fisicos/{id}`, `POST /recursos-fisicos`, `PUT /recursos-fisicos/{id}`, `DELETE /recursos-fisicos/{id}` |
| Solicitudes | `GET /solicitudes-consultas` (público), `GET /solicitudes-consultas/{id}`, `POST /solicitudes-consultas`, `PUT /solicitudes-consultas/{id}`, `PATCH /solicitudes-consultas/{id}/recurso-fisico`, `PATCH /solicitudes-consultas/{id}/estado`, `PATCH /solicitudes-consultas/{id}/docente` |
| Solicitudes (extra) | `GET /solicitudes-consultas/mis-solicitudes`, `GET /solicitudes-consultas/{id}/eventos` |
| Comentarios | `POST /comentarios`, `GET /comentarios/{id}`, `GET /comentarios/solicitud/{solicitudId}`, `PUT /comentarios/{id}` |
| Notificaciones | `GET /notificaciones`, `GET /notificaciones/no-leidas/count`, `PATCH /notificaciones/{id}/leer` |

> Públicos: `/auth/*`, `GET /programas` y `GET /solicitudes-consultas` (colección). Todo lo demás requiere JWT, incluido `GET /solicitudes-consultas/{id}`, igual que en el `SecurityConfig` original. A diferencia del original (que permitía el `POST` a nivel de filtro), aquí la creación de solicitudes exige autenticación porque el servicio necesita al estudiante autenticado.
>
> `mis-solicitudes` y `{id}/eventos` ya existían en la capa de servicios del backend original pero no estaban expuestos; aquí se exponen y requieren JWT.

---

## 8. Autenticación

- Envía el token en cada petición protegida:

  ```http
  Authorization: Bearer <JWT>
  ```

- El login responde con:

  ```json
  {
    "token": "eyJ...",
    "id_usuario": 1,
    "correo": "usuario@correo.com",
    "nombre": "Nombre Apellido",
    "rol": "ESTUDIANTE",
    "tipo": "Bearer"
  }
  ```

- Contraseñas almacenadas con **BCrypt**.
- Tokens de recuperación de un solo uso con vigencia de **30 minutos**.

---

## 9. Manejo de errores

Todas las respuestas de error conservan el formato original:

```json
{
  "timestamp": "2026-07-29T14:00:00",
  "status": 400,
  "error": "Bad Request",
  "message": "Error de validació.",
  "errors": {
    "correo": "El correo es obligatorio"
  }
}
```

Se implementa con un middleware global `app.onError` que traduce las excepciones de dominio y los errores de validación de Zod.

---

## 10. Reglas de negocio conservadas

- Eliminación lógica (`activo`) en usuarios, programas, módulos, sedes, bloques y recursos físicos.
- Unicidad de correo/identificación de usuario, número de consulta y token de recuperación.
- `numeroConsulta` con formato `SC-AAAA-NNNNNN`.
- El estudiante se obtiene del JWT; el docente debe tener rol `DOCENTE`.
- Transiciones de estado válidas:
  - `PENDIENTE → EN_PROCESO | RECHAZADA | CANCELADA`
  - `EN_PROCESO → RESUELTA | CANCELADA`
- Motivo obligatorio al rechazar/cancelar y al reprogramar fecha/hora.
- Comentarios solo entre participantes y solo cuando la solicitud está `EN_PROCESO`.
- Cada acción relevante registra un `EventoSolicitud` y genera notificaciones.
- Correos: el envío se registra en consola (igual que el `EmailServiceImpl` original).

---

## 11. Notas sobre Neon / Drizzle

- El driver `neon-http` no soporta transacciones interactivas. Las operaciones se ejecutan de forma secuencial; si en el futuro se requieren transacciones, se puede cambiar al driver WebSocket de Neon. Como consecuencia, si falla una notificación o un evento después de guardar un cambio, no hay rollback automático. Cuando es posible, las validaciones y autorizaciones se ejecutan antes de escribir.
- Los timestamps se almacenan como `timestamp` sin zona horaria y se serializan en formato ISO (`YYYY-MM-DDTHH:mm:ss`) para mantener el contrato original. Se usa la hora local del servidor (`America/Bogota`), igual que `LocalDateTime.now()` en el backend original.
- Las migraciones generadas se versionan en `drizzle/`.

---

## 12. Diferencias intencionales con el backend original

- **Autenticación de solicitudes:** `POST /solicitudes-consultas` (y las subrutas `PUT`/`PATCH`) exigen JWT. En el original la colección estaba en `permitAll` y una llamada anónima terminaba en error interno; aquí responde `401` con el formato de error del proyecto.
- **Validación uniforme:** se aplican los esquemas Zod a todos los endpoints, incluidos `forgot-password`, `reset-password` y las solicitudes, donde el original no tenía `@Valid`. Los mensajes se tomaron de las anotaciones originales; donde el original no validaba, se añadió una validación coherente.
- **Respuestas 401:** token ausente o inválido responde `401` JSON uniforme en lugar del entry point por defecto de Spring Security.
- **Endpoints extra:** `GET /` (texto de salud), `GET /solicitudes-consultas/mis-solicitudes` y `GET /solicitudes-consultas/{id}/eventos`.
- **CORS:** se refleja el `Origin` y, en preflight, el método y las cabeceras solicitadas, manteniendo `allowCredentials`. No se envían `Access-Control-Max-Age` ni `Access-Control-Expose-Headers`, igual que la configuración original.
- **Timestamps de error:** se emiten con precisión de segundos (`YYYY-MM-DDTHH:mm:ss`).

---

## 13. Git

El repositorio se inicializó con rama `main` y remoto:

```bash
git remote add origin https://github.com/davicq17/SistemaConsultas-Backend.git
```

Para publicar:

```bash
git add .
git commit -m "feat: migrar backend a Hono + TypeScript + Drizzle"
git push -u origin main
```
