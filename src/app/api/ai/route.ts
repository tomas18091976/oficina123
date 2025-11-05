import { NextResponse } from "next/server";
import { KB, search } from "@/data";

function formatTutorial(t: any, car?: string) {
  const head = car ? `Para o ${car}, aqui vai:` : `Vamos a isso:`;
  return [
    `${head} **${t.title}**`,
    ``,
    `**Segurança:**`,
    ...t.safety.map((s: string) => `- ${s}`),
    ``,
    `**Ferramentas:** ${t.tools.join(", ")}`,
    ``,
    `**Passo a passo:**`,
    ...t.steps.map((s: string, i: number) => `${i+1}. ${s}`),
    ``,
    `**Dicas:**`,
    ...t.tips.map((s: string) => `- ${s}`),
    ``,
    `Se precisares, posso adaptar os passos ao teu modelo/motor e orçamento de ferramentas.`
  ].join("\n");
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q") || "";
  const matches = search(q).map(t => ({ slug: t.slug, title: t.title, level: t.level, duration: t.duration }));
  return NextResponse.json({ matches });
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const messages = body.messages ?? [];
  const last = messages[messages.length - 1]?.content?.toLowerCase() || "";
  const carMatch = last.match(/(\b[\w\s.-]{2,}\b)\s*[—-]\s*(.*)/i);
  const car = carMatch ? carMatch[1] : undefined;
  const task = carMatch ? carMatch[2] : last;

  const candidates = search(task);
  if (candidates.length) {
    const best = candidates[0];
    const answer = formatTutorial(best, car);
    return NextResponse.json({ answer });
  }

  const answer = [
    "Ainda não tenho um guia específico para isso.",
    "Diz-me o modelo, ano/motor e descreve a tarefa (ex.: \"Focus 1.0 EcoBoost 2018 — trocar correia auxiliar\").",
    "Posso criar um passo a passo com ferramentas, segurança e dicas, e apontar referências do manual."
  ].join("\n\n");
  return NextResponse.json({ answer });
}
