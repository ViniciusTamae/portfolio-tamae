// Fatos estruturais, independentes de idioma. O texto narrativo (bio, título
// de cada cargo/formação, período, descrição) vive em src/i18n/translations.ts,
// casado com estes registros pelo campo `id`.
export const profile = {
  name: "Vinicius Tamae",
  location: "Brasil · Remoto",
  email: "tamaevinicius@gmail.com",
  github: "https://github.com/ViniciusTamae",
  githubUser: "ViniciusTamae",
  linkedin: "https://www.linkedin.com/in/vinicius-tamae-97a50223b",
  whatsapp: "https://wa.me/5514997085466",
  // Currículo por idioma: o PT mantém o URL legado; downloadName é o nome do arquivo salvo.
  resumeFiles: {
    pt: { path: "/curriculo-vinicius-tamae.pdf", downloadName: "Vinicius_Tamae_CV.pdf" },
    en: { path: "/curriculo-vinicius-tamae-en.pdf", downloadName: "Vinicius_Tamae_CV_EN.pdf" },
  },
  // Agrupado por área — o rótulo de cada grupo (traduzível) vive em
  // translations.ts, casado pelo campo `id`, no mesmo padrão da timeline.
  // Ordem deliberada: o que mais diferencia (IA/LLM) aparece logo depois
  // das linguagens, não no meio da lista. Categorias de item único
  // (mensageria, validação, observabilidade) foram incorporadas a
  // infra & devops para reduzir a lista sem perder nenhuma tag.
  skillGroups: [
    { id: "languages", items: ["TypeScript", "JavaScript", "Python", "SQL"] },
    {
      id: "ai",
      items: [
        "LangChain",
        "LangGraph",
        "Claude / Anthropic API",
        "OpenAI API",
        "RAG",
        "Function / Tool Calling",
        "Prompt Engineering",
        "Slot Filling",
        "Agent Evals",
        "Vector Search (Typesense)",
        "Claude Code",
        "MCP",
        "Multi-agent systems",
        "Structured Outputs",
        "Embeddings",
        "Prompt Caching",
        "Human-in-the-loop",
      ],
    },
    { id: "backend", items: ["NestJS", "Node.js", "Express"] },
    { id: "apis", items: ["REST", "GraphQL (Apollo)"] },
    { id: "data", items: ["PostgreSQL", "TypeORM", "Redis"] },
    { id: "testing", items: ["Jest", "ts-jest", "tsx"] },
    { id: "quality", items: ["ESLint", "Prettier"] },
    {
      id: "infra",
      items: [
        "Docker",
        "Docker Compose",
        "Git / Git Flow",
        "CI/CD",
        "RabbitMQ",
        "Zod",
        "New Relic",
        "GitLab",
        "AWS (Athena)",
        "Kibana",
      ],
    },
    { id: "other", items: ["PHP", "E2E testing"] },
    { id: "methodology", items: ["Scrum", "Clean Code", "SOLID", "Behavioral Regression Testing", "DDD"] },
  ],
  // Início e fim em anos (mês / 12). Quem não terminou vai até a borda da linha do tempo.
  timeline: [
    {
      id: "vinna-ai",
      place: "Vinna AI",
      start: 2026 + 10 / 12,
      end: 2027,
      current: true,
      type: "experiencia" as const,
    },
    {
      id: "funcional",
      place: "Funcional Health Tech",
      start: 2026 + 8 / 12,
      end: 2026 + 10 / 12,
      type: "experiencia" as const,
    },
    {
      id: "pedbot-pleno",
      place: "Pedbot",
      start: 2026 + 1 / 12,
      end: 2026 + 8 / 12,
      type: "experiencia" as const,
    },
    {
      id: "pedbot-jr2",
      place: "Pedbot",
      start: 2025 + 5 / 12,
      end: 2026 + 1 / 12,
      type: "experiencia" as const,
    },
    {
      id: "pedbot-jr1",
      place: "Pedbot",
      start: 2024 + 5 / 12,
      end: 2025 + 5 / 12,
      type: "experiencia" as const,
    },
    {
      id: "pedbot-estagio",
      place: "Pedbot",
      start: 2023 + 9 / 12,
      end: 2024 + 5 / 12,
      type: "experiencia" as const,
    },
    {
      id: "fiap-mba",
      place: "FIAP, MBA",
      start: 2026,
      end: 2028,
      type: "formacao" as const,
    },
    {
      id: "hospital",
      place: "Hospital Espírita de Marília",
      start: 2023,
      end: 2024,
      type: "experiencia" as const,
    },
    {
      id: "unimar",
      place: "UNIMAR",
      start: 2023,
      end: 2026,
      type: "formacao" as const,
    },
  ],
};

export type TimelineItem = (typeof profile.timeline)[number];
