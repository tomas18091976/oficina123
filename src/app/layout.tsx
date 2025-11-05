import "./../styles/globals.css";
import Link from "next/link";
import type { ReactNode } from "react";

export const metadata = {
  title: "Oficina IA — Aprenda Manutenção Automóvel",
  description: "Site educativo com IA para ensinar manutenção e reparação automóvel, passo a passo.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt">
      <body>
        <header className="bg-white border-b">
          <nav className="max-w-5xl mx-auto p-4 flex gap-6 items-center">
            <Link href="/" className="font-bold text-xl">Oficina IA</Link>
            <div className="flex gap-4">
              <Link href="/tutoriais" className="hover:underline">Tutoriais</Link>
              <Link href="/assistente" className="hover:underline">Assistente IA</Link>
              <Link href="/sobre" className="hover:underline">Sobre</Link>
            </div>
          </nav>
        </header>
        <main className="max-w-5xl mx-auto p-6">{children}</main>
        <footer className="max-w-5xl mx-auto p-6 text-sm text-slate-500">
          © {new Date().getFullYear()} Oficina IA. Conteúdo educativo; confirme sempre o manual do fabricante.
        </footer>
      </body>
    </html>
  );
}
