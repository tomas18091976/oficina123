"use client";
import { useState } from "react";

type Msg = { role: "user" | "assistant", content: string };

export default function AssistentePage() {
  const [messages, setMessages] = useState<Msg[]>([
    { role: "assistant", content: "Olá! Sou a tua assistente de manutenção automóvel. Diz-me o carro e a tarefa (ex.: \"Golf 1.6 TDI 2014 — trocar óleo\")." }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function send() {
    if (!input.trim()) return;
    const next = [...messages, { role: "user", content: input }];
    setMessages(next);
    setInput("");
    setLoading(true);
    const res = await fetch("/api/ai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: next }),
    });
    const data = await res.json();
    setMessages(m => [...m, { role: "assistant", content: data.answer }]);
    setLoading(false);
  }

  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-bold">Assistente IA</h1>
      <div className="card space-y-3">
        <div className="h-[50vh] overflow-y-auto space-y-3">
          {messages.map((m, i) => (
            <div key={i} className={m.role === "assistant" ? "bg-slate-100 p-3 rounded-xl" : "text-right"}>
              <p>{m.content}</p>
            </div>
          ))}
          {loading && <p className="text-slate-500">A pensar...</p>}
        </div>
        <div className="flex gap-2">
          <input
            className="border rounded-xl px-3 py-2 flex-1"
            placeholder="Descreve o teu veículo e o que queres fazer..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" ? send() : null}
          />
          <button className="btn btn-primary" onClick={send}>Enviar</button>
        </div>
      </div>
      <p className="text-sm text-slate-500">
        Nota: respostas geradas a partir da base de conhecimento local. Para produção, liga uma API de IA real (OpenAI, etc.).
      </p>
    </section>
  );
}
