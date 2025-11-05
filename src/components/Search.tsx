"use client";
import { useState } from "react";
import Link from "next/link";

export default function Search() {
  const [q, setQ] = useState("");
  const [res, setRes] = useState<any[]>([]);

  async function onSearch(e: React.FormEvent) {
    e.preventDefault();
    const r = await fetch(`/api/ai?q=${encodeURIComponent(q)}`);
    const data = await r.json();
    setRes(data.matches || []);
  }

  return (
    <div className="card">
      <form onSubmit={onSearch} className="flex gap-2">
        <input
          className="border rounded-xl px-3 py-2 flex-1"
          placeholder="Procurar: óleo, pastilhas, bateria..."
          value={q}
          onChange={e => setQ(e.target.value)}
        />
        <button className="btn btn-primary" type="submit">Pesquisar</button>
      </form>

      {res.length > 0 && (
        <div className="mt-4 grid md:grid-cols-2 gap-3">
          {res.map((t: any) => (
            <Link key={t.slug} href={`/tutoriais/${t.slug}`} className="p-3 border rounded-xl hover:bg-slate-50">
              <p className="font-medium">{t.title}</p>
              <p className="text-sm text-slate-600">{t.level} • {t.duration}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
