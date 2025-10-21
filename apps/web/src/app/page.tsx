import Link from "next/link";

export default function Home() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col gap-6 rounded-3xl border border-foreground/10 bg-background/80 p-8 shadow-sm backdrop-blur">
      <h2 className="text-3xl font-semibold">Bienvenido 👋</h2>
      <p className="text-lg text-foreground/80">
        Este workspace usa Turborepo con PNPM para coordinar la aplicación web Next.js y la
        infraestructura de Supabase. La autenticación por correo y contraseña está
        preconfigurada y las políticas RLS garantizan el acceso seguro a los datos.
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        <Link
          href="https://supabase.com/docs"
          className="rounded-lg border border-foreground/20 px-4 py-3 text-center text-sm font-medium transition hover:border-foreground/40"
        >
          Documentación Supabase
        </Link>
        <Link
          href="https://nextjs.org/docs"
          className="rounded-lg border border-foreground/20 px-4 py-3 text-center text-sm font-medium transition hover:border-foreground/40"
        >
          Documentación Next.js
        </Link>
      </div>
      <p className="text-sm text-foreground/60">
        Configura tus variables de entorno en <code>.env</code> y ejecuta <code>pnpm dev</code> para
        iniciar el modo desarrollo.
      </p>
    </section>
  );
}
