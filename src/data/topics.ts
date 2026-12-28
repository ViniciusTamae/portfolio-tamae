import type { Tone } from "./tones";

/** Assuntos da abertura: posição no quadro (0 a 1), cor e quantos dos 437 pontos cada um tem. */
export const topics = [
  { id: "agents", tone: "model", x: 0.1, y: 0.37, points: 70 },
  { id: "rag", tone: "data", x: 0.37, y: 0.11, points: 58 },
  { id: "mcp", tone: "tool", x: 0.81, y: 0.15, points: 50 },
  { id: "evals", tone: "quality", x: 0.93, y: 0.35, points: 62 },
  { id: "queues", tone: "tool", x: 0.9, y: 0.58, points: 46 },
  { id: "cost", tone: "data", x: 0.1, y: 0.59, points: 48 },
  { id: "e2e", tone: "quality", x: 0.58, y: 0.05, points: 60 },
  { id: "career", tone: "model", x: 0.13, y: 0.15, points: 43 },
] as const satisfies readonly { id: string; tone: Tone; x: number; y: number; points: number }[];

export type TopicId = (typeof topics)[number]["id"];

// Começos de palavra que citam cada assunto, sem acento, nos dois idiomas.
const mentions: Record<TopicId, RegExp> = {
  agents: /\bagent/,
  rag: /\brag\b/,
  mcp: /\bmcp\b/,
  evals: /\bevals?\b/,
  queues: /\b(mensageria|messaging|rabbitmq)\b/,
  cost: /\b(custo|cost)/,
  e2e: /\b(e2e|testes?|tests?|testing|testa)\b/,
  career: /\b(trajetoria|carreira|career)\b/,
};

/** Assuntos citados com todas as letras no texto. Não deduz nada além disso. */
export function topicsIn(text: string): TopicId[] {
  const plain = text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  return topics.filter((topic) => mentions[topic.id].test(plain)).map((topic) => topic.id);
}
