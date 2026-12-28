// Stack por projeto. Nome, descrição e rótulos traduzíveis das tags vivem
// em src/i18n/translations.ts.
export const featuredProjects = [
  {
    id: "legacy-flow-testing",
    stack: ["Claude Code", "MCP", "E2E Testing", "PHP"],
  },
  {
    id: "incident-to-change",
    stack: ["Claude Code", "MCP", "Claude Haiku"],
  },
  {
    id: "whatsapp-ai",
    stack: ["LangChain", "Node.js", "TypeScript", "NLP", "Tool Calling"],
  },
  {
    id: "projeto-maria",
    stack: [
      "NestJS",
      "LangGraph",
      "RabbitMQ",
      "Redis",
      "GraphQL",
      "TypeORM",
      "PostgreSQL",
      "Typesense",
      "Prompt Caching",
      "RAG",
    ],
  },
  {
    id: "evals",
    stack: ["TypeScript", "Node.js", "PostgreSQL", "YAML", "Zod"],
  },
] as const;

export type ProjectId = (typeof featuredProjects)[number]["id"];

/** Skills usadas em cada case; os nomes são os de `profile.skillGroups`. */
export const skillsByCase = {
  flow: ["Claude Code", "MCP", "E2E testing", "PHP"],
  maria: [
    "NestJS",
    "LangGraph",
    "RabbitMQ",
    "Redis",
    "GraphQL (Apollo)",
    "TypeORM",
    "PostgreSQL",
    "Vector Search (Typesense)",
    "Prompt Caching",
    "RAG",
  ],
  whatsapp: ["LangChain", "Node.js", "TypeScript", "Function / Tool Calling"],
  evals: ["TypeScript", "Node.js", "PostgreSQL", "Zod", "Agent Evals", "Behavioral Regression Testing"],
} as const;

export type SkillCase = keyof typeof skillsByCase;
