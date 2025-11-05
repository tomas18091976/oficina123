import oil from "./tutorials/troca-de-oleo.json";
import brakes from "./tutorials/substituicao-pastilhas-travao.json";
import battery from "./tutorials/substituir-bateria.json";
import tires from "./tutorials/rodizio-pneus.json";
import plugs from "./tutorials/troca-velas-ignicao.json";

export type Tutorial = typeof oil;
export const KB: Tutorial[] = [oil, brakes, battery, tires, plugs];

export function findBySlug(slug: string) {
  return KB.find(t => t.slug === slug);
}

export function search(query: string) {
  const q = (query || "").toLowerCase();
  if (!q) return [];
  return KB.filter(t =>
    t.title.toLowerCase().includes(q) ||
    t.slug.toLowerCase().includes(q) ||
    t.steps.join(" ").toLowerCase().includes(q) ||
    t.tips.join(" ").toLowerCase().includes(q)
  );
}
