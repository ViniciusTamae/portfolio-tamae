import type { translations } from "../i18n/translations";
import type { Tone } from "./tones";

type Copy = (typeof translations)["pt"]["projects"]["messageTrace"];

export type TraceBar = {
  /** Faixa traduzível (chave de `lanes`) ou nome próprio, como "RabbitMQ". */
  lane: keyof Copy["lanes"] | "RabbitMQ" | "Redis" | "WhatsApp" | "LangGraph" | "RAG";
  /** "waiting" e "free" são tempo parado e tempo livre: não têm cor de papel. */
  kind: Tone | "waiting" | "free";
  /** Início e tamanho, de 0 a 1. Ilustrativos: não representam tempos medidos. */
  start: number;
  size: number;
  label: keyof Copy["labels"];
};

// O caminho de uma mensagem em cada fase da MarIA, na ordem de `messageTrace.stages`.
export const messageTrace: TraceBar[][] = [
  [
    { lane: "systemA", kind: "tool", start: 0, size: 0.16, label: "sends" },
    { lane: "systemA", kind: "waiting", start: 0.16, size: 0.62, label: "waiting" },
    { lane: "systemB", kind: "tool", start: 0.2, size: 0.55, label: "processes" },
    { lane: "systemA", kind: "tool", start: 0.78, size: 0.2, label: "continues" },
  ],
  [
    { lane: "systemA", kind: "tool", start: 0, size: 0.16, label: "sends" },
    { lane: "systemA", kind: "free", start: 0.16, size: 0.82, label: "free" },
    { lane: "RabbitMQ", kind: "data", start: 0.14, size: 0.3, label: "holds" },
    { lane: "Redis", kind: "data", start: 0.36, size: 0.2, label: "locksChat" },
    { lane: "systemB", kind: "tool", start: 0.42, size: 0.5, label: "processes" },
  ],
  [
    { lane: "WhatsApp", kind: "tool", start: 0, size: 0.12, label: "message" },
    { lane: "RabbitMQ", kind: "data", start: 0.1, size: 0.12, label: "queue" },
    { lane: "Redis", kind: "data", start: 0.2, size: 0.1, label: "lock" },
    { lane: "LangGraph", kind: "model", start: 0.28, size: 0.26, label: "extracts" },
    { lane: "validation", kind: "quality", start: 0.5, size: 0.16, label: "checks" },
    { lane: "RAG", kind: "data", start: 0.62, size: 0.16, label: "context" },
    { lane: "reply", kind: "model", start: 0.76, size: 0.22, label: "answers" },
  ],
];
