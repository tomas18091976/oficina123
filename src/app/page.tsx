import Link from "next/link";
import Search from "@/components/Search";
import { KB } from "@/data";

export default function Home() {
  return (
    <section className="space-y-8">
      <div className="card text-center">
        <h1 className="text-4xl font-bold">Aprenda manutenção automóvel com IA</h1>
        <p className="text-slate-600 mt-2">
          Tutoriais passo a passo e um assistente inteligente para tirar dúvidas, poupar no mecânico
          e até ganhar algum dinheiro com o seu trabalho.
        </p>
        <div className="mt-5 flex gap-3 justify-center">
          <Link className="btn btn-primary" href="/assistente">Falar com a IA</Link>
          <Link className="btn" href="/tutoriais">Ver Tutoriais</Link>
        </div>
      </div>

      <Search />

      <div className="grid md:grid-cols-2 gap-4">
        {KB.slice(0,4).map(t => (
          <Link key={t.slug} href={`/tutoriais/${t.slug}`} className="card hover:shadow-md transition">
            <h3 className="font-semibold text-lg">{t.title}</h3>
            <p className="text-sm text-slate-600">{t.level} • {t.duration}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
