# Monorepo Supabase + Next.js

Este repositorio contiene un workspace gestionado con **Turborepo** y **PNPM** que incluye:

- `apps/web`: Aplicación Next.js con Tailwind CSS y modo oscuro/claro.
- `apps/supabase`: Configuración de Supabase CLI con autenticación por correo/contraseña y políticas RLS.

## Requisitos previos

- [PNPM](https://pnpm.io/) 8+ (Corepack recomendado)
- [Node.js](https://nodejs.org/) 18+
- [Docker](https://www.docker.com/) y Docker Compose v2
- [Supabase CLI](https://supabase.com/docs/guides/cli) (opcional si se usa el contenedor incluido)

## Instalación

```bash
pnpm install
```

> Si la instalación falla por falta de acceso al registro privado, asegúrate de haber configurado las credenciales correctas en `~/.npmrc`.

## Variables de entorno

Copia los archivos `.env.example` al nivel correspondiente y actualiza los valores:

```bash
cp .env.example .env
cp apps/web/.env.example apps/web/.env
cp apps/supabase/supabase/.env.example apps/supabase/supabase/.env
```

Variables principales:

- `NEXT_PUBLIC_SUPABASE_URL`: URL pública del proyecto Supabase.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Clave anónima para el cliente web.
- `SUPABASE_DB_PASSWORD`: Contraseña de la base de datos local.

## Uso

### Desarrollo local

```bash
pnpm dev
```

- `apps/web`: se sirve en `http://localhost:3000`.
- `apps/supabase`: utiliza la configuración de `supabase/config.toml` y las migraciones de `supabase/migrations`.

### Ejecutar Supabase localmente

```bash
pnpm --filter supabase start
```

> Requiere Docker. Los servicios se publican en los puertos `54321-54324` según el archivo `config.toml`.

Para detener o reiniciar:

```bash
pnpm --filter supabase stop
pnpm --filter supabase reset
```

### Test y lint

```bash
pnpm lint
pnpm test
```

### Deploy

El script `pnpm deploy` ejecuta el pipeline de Turborepo (`build` → `deploy`). Ajusta los comandos en cada proyecto según tu proveedor.

## CI

El flujo `ci.yml` ejecuta instalación, lint, test y verificación de build. Se puede extender con pasos de despliegue a gusto.

## RLS y autenticación

- La autenticación por correo/contraseña está habilitada en `supabase/config.toml`.
- La migración `20240708120000_init.sql` crea la tabla `profiles` enlazada a `auth.users` y aplica políticas RLS para permitir que cada usuario gestione únicamente su perfil.
- El trigger `handle_new_user` sincroniza automáticamente los registros entre `auth.users` y `public.profiles`.

## Docker Compose

Utiliza `docker-compose.yml` para ejecutar el frontend y la base de datos localmente con un solo comando:

```bash
docker compose up --build
```

## Estructura

```
.
├── apps
│   ├── supabase
│   │   └── supabase
│   │       ├── config.toml
│   │       ├── migrations
│   │       └── seed.sql
│   └── web
│       └── src
│           └── app
├── docker-compose.yml
├── pnpm-workspace.yaml
├── turbo.json
└── .github/workflows/ci.yml
```
