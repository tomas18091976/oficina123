import { findBySlug } from "@/data";
import { notFound } from "next/navigation";

export default function Tutorial({ params }: { params: { slug: string } }) {
  const data = findBySlug(params.slug);
  if (!data) return notFound();

  return (
    <article className="space-y-6">
      <header className="card">
        <h1 className="text-3xl font-bold">{data.title}</h1>
        <p className="text-slate-600">{data.level} • {data.duration}</p>
      </header>

      <section className="card">
        <h2 className="font-semibold text-lg mb-2">Segurança primeiro</h2>
        <ul className="list-disc pl-6 space-y-1">
          {data.safety.map((s: string, i: number) => <li key={i}>{s}</li>)}
        </ul>
      </section>

      <section className="card">
        <h2 className="font-semibold text-lg mb-2">Ferramentas</h2>
        <ul className="list-disc pl-6 space-y-1">
          {data.tools.map((s: string, i: number) => <li key={i}>{s}</li>)}
        </ul>
      </section>

      <section className="card">
        <h2 className="font-semibold text-lg mb-2">Passo a passo</h2>
        <ol className="list-decimal pl-6 space-y-2">
          {data.steps.map((s: string, i: number) => <li key={i}>{s}</li>)}
        </ol>
      </section>

      <section className="card">
        <h2 className="font-semibold text-lg mb-2">Dicas</h2>
        <ul className="list-disc pl-6 space-y-1">
          {data.tips.map((s: string, i: number) => <li key={i}>{s}</li>)}
        </ul>
      </section>
    </article>
  );
}
