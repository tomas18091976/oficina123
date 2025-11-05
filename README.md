# Oficina IA — Site educativo com Assistente de Manutenção Automóvel

**Objetivo:** ensinar qualquer pessoa a realizar trabalhos de manutenção/reparação em veículos, com um **assistente de IA** para guiar passo a passo e tirar dúvidas.

## Funcionalidades
- 🎯 **Tutoriais** com segurança, ferramentas e passos detalhados.
- 🤖 **Assistente IA** (página `/assistente`) que entende a tarefa e devolve um guia estruturado da base local.
- 🔎 **Pesquisa** rápida por tema (óleo, travões, bateria…).
- ⚠️ Foco em **segurança** e boas práticas.

## Stack
- Next.js 14 (App Router) + TypeScript + TailwindCSS
- Base de conhecimento local em JSON (`src/data/tutorials/*`)

## Como correr
```bash
pnpm i   # ou npm i / yarn
npm run dev
# abrir http://localhost:3000
```

## Como ligar a uma IA real (OpenAI, etc.)
- Substituir a lógica de `src/app/api/ai/route.ts` por uma chamada ao provedor de IA.
- Exemplo (pseudo-código):
  ```ts
  // dentro de POST:
  const userText = messages[messages.length - 1].content;
  const system = "Ajuda o utilizador em manutenção automóvel. Prioriza segurança e torques do fabricante.";
  // Ex.: OpenAI SDK oficial
  // const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  // const response = await openai.chat.completions.create({
  //   model: "gpt-4o-mini",
  //   messages: [{ role: "system", content: system }, ...messages]
  // });
  // return NextResponse.json({ answer: response.choices[0].message.content });
  ```
- **Contexto**: envia excertos do tutorial correspondente (retrieval) antes da pergunta do utilizador.

## Ideias de evolução
- Autenticação + favoritos e histórico.
- Conteúdo por modelo/motor (pares de torque, intervalos de manutenção).
- Upload de fotos/vídeo para diagnóstico assistido.
- Orçamentador (peças/ferramentas) e estimativa de tempo.
- Base de dados (Postgres/Prisma) para conteúdos, avaliações e feedback.
- Multi-idioma (pt, en, es).

> Aviso: conteúdo educativo. Confirme sempre o manual do fabricante e normas de segurança.
