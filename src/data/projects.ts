// Stack por projeto. Nome, descrição e rótulos traduzíveis das tags vivem
// em src/i18n/translations.ts.
export type FeaturedProject = {
  id: string;
  stack: string[];
};

export const featuredProjects: FeaturedProject[] = [
  {
    id: "legacy-flow-testing",
    stack: ["Claude Code", "MCP", "E2E Testing", "PHP"],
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
];
