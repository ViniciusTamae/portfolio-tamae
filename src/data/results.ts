// Resultados da faixa de números: cor e comprimento (em %) das barras de antes e depois.
// Rótulos e valores vivem em src/i18n/translations.ts, casados pelo campo `id`.
export const results = [
  { id: "cost", tone: "model", before: 100, after: 25 },
  { id: "time", tone: "tool", before: 100, after: 50 },
  { id: "cache", tone: "quality", before: 82, after: 93 },
  { id: "quality", tone: "data", before: 97, after: 97.9 },
] as const;
