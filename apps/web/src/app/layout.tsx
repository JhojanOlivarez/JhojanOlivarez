import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { ThemeToggle } from "@/components/theme-toggle";

export const metadata: Metadata = {
  title: "Supabase Starter",
  description:
    "Workspace con Next.js y Supabase listo para Auth con correo y políticas RLS seguras"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <header className="flex items-center justify-between px-6 py-4">
            <div>
              <p className="text-xs uppercase tracking-widest text-foreground/60">
                Monorepo Turborepo
              </p>
              <h1 className="text-2xl font-semibold">Supabase + Next.js</h1>
            </div>
            <ThemeToggle />
          </header>
          <main className="px-6 pb-16">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
