# Supabase app

Contiene la configuración de Supabase CLI utilizada por el monorepo.

## Scripts

- `pnpm --filter supabase start`: levanta el stack local (requiere Docker).
- `pnpm --filter supabase stop`: detiene los contenedores.
- `pnpm --filter supabase reset`: restaura la base de datos aplicando las migraciones.
- `pnpm --filter supabase types`: genera tipos de TypeScript.

## Migraciones y políticas

La migración `20240708120000_init.sql` crea la tabla `public.profiles` enlazada con `auth.users`, habilita RLS y define políticas para que cada usuario sólo pueda leer y modificar su propio registro. Además, se crea un trigger que sincroniza automáticamente los perfiles cuando un usuario se registra mediante autenticación de correo/contraseña.
