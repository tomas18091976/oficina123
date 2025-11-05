import Link from "next/link";
import { KB } from "@/data";

export default function TutorialsPage() {
  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold">Tutoriais</h1>
      <div className="grid md:grid-cols-2 gap-4">
        {KB.map(t => (
          <Link key={t.slug} href={`/tutoriais/${t.slug}`} className="card hover:shadow-md transition">
            <h3 className="font-semibold text-lg">{t.title}</h3>
            <p className="text-sm text-slate-600">{t.level} • {t.duration}</p>
            <p className="text-slate-700 mt-2">Ferramentas: {t.tools.join(", ")}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
