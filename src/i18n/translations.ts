export type Lang = "pt" | "en";

export const translations = {
  pt: {
    metaDescription:
      "AI Engineer — sistemas multiagentes e LLMs em produção. Python · TypeScript · LangGraph · RAG · MCP",
    nav: {
      main: "Navegação principal",
      menu: "Menu",
      openMenu: "Abrir menu",
      closeMenu: "Fechar menu",
      skip: "Ir para o conteúdo",
      darkTheme: "Tema escuro",
      sobre: "Sobre",
      skills: "Skills",
      experiencia: "Experiência",
      hackathon: "Hackathon",
      projetos: "Projetos",
      contato: "Contato",
    },
    hero: {
      role: "AI Engineer",
      tagline: "Python · TypeScript · LangGraph · RAG · MCP",
      summary:
        "AI Engineer focado em sistemas multiagentes e LLMs em produção — do protótipo ao custo otimizado, com qualidade medida por evals.",
      ctaProjects: "Ver cases",
      ctaContact: "Contato",
      ctaResume: "Currículo",
    },
    about: {
      title: "Quem sou eu",
      highlightsLabel: "Destaques",
      highlights: [
        { value: "~3 anos", label: "no grupo Funcional, de estagiário a pleno" },
        { value: "−75%", label: "no custo por atendimento do MarIA (R$ 0,68 → R$ 0,17)" },
        { value: "POC → contrato", label: "o agente criado para a DPSP virou cliente pagante" },
      ],
      paragraphs: [
        "Sou AI Engineer, especializado em agentes de IA e sistemas conversacionais com LLMs em produção. Em cerca de 3 anos no grupo Funcional, cresci de estagiário a pleno na Pedbot, onde levei os chatbots de WhatsApp de function calling para agentes com LangChain/LangGraph. Depois, já na Funcional, apliquei agentes (Claude Code + MCP) a um produto legado. Hoje desenvolvo soluções de IA em Python.",
        "Minha trajetória passou por migrar sistemas de atendimento de function calling simples para agentes orquestrados com LangChain e LangGraph, incluindo pipelines de extração de dados, validação e resolução de ambiguidade antes da execução de ações automatizadas. Construí também um framework próprio de testes de regressão comportamental para validar esses agentes em produção — sem depender de LLM-as-judge, com validação direta no estado do banco de dados.",
        "No MarIA, chatbot de vendas via WhatsApp, migrei a comunicação entre sistemas de HTTP síncrono para mensageria assíncrona com RabbitMQ, sem impactar a experiência do usuário. Garanti consistência de estado em conversas concorrentes do mesmo usuário com locks distribuídos no Redis e coalescing de mensagens rápidas, evitando race conditions. Construí APIs RESTful e GraphQL com NestJS, além de integrações VTEX para e-commerce, ambientes com Docker/Docker Compose e monitoramento com New Relic.",
        "Também aplico IA a QA: na Funcional, criei com Claude Code uma skill que mapeou as telas de um produto legado e gerou testes e2e declarativos, e antes disso automatizei testes de fluxos conversacionais com Claude Skills, simulando atendimento real de ponta a ponta.",
        "Tecnicamente, tenho base sólida em TypeScript, JavaScript, Python, SQL, Node.js e NestJS, com experiência prática em RAG, prompt engineering, avaliação comparativa entre LLMs (OpenAI e Anthropic/Claude) e infraestrutura de sistemas assíncronos em escala. Sou graduado em Análise e Desenvolvimento de Sistemas pela UNIMAR (2025) e atualmente curso o MBA em AI Engineering & Multi-Agents pela FIAP.",
        "Acredito que meu principal diferencial é a combinação entre progressão técnica real — uma POC que construí virou contrato de cliente pagante — e rigor de qualidade: prefiro validar agentes de IA direto no estado do sistema a confiar em outra LLM julgando a própria LLM.",
      ],
    },
    skills: {
      title: "Stack e ferramentas",
      categories: {
        languages: "Linguagens",
        ai: "IA e LLMs",
        backend: "Backend e frameworks",
        apis: "APIs",
        data: "Banco de dados e ORM",
        testing: "Testes",
        quality: "Lint e qualidade",
        infra: "Infra e DevOps",
        other: "Outras ferramentas",
        methodology: "Metodologias",
      },
      itemLabels: {
        "Multi-agent systems": "Sistemas multiagentes",
        "E2E testing": "Testes e2e",
      },
    },
    experience: {
      title: "Experiência & Formação",
      legendLabel: "Tipos de registro",
      badgeExperiencia: "Experiência profissional",
      badgeFormacao: "Formação acadêmica",
      items: {
        "vinna-ai": {
          title: "AI Engineer Pleno",
          period: "nov/2026 – atual",
          description:
            "Desenvolvo e evoluo as soluções de IA da empresa em Python, incluindo um assistente virtual em produção e um orquestrador de múltiplas IAs.",
        },
        funcional: {
          title: "Desenvolvedor Full Stack Pleno",
          period: "set/2026 – nov/2026",
          description:
            "Realocado da Pedbot após a incorporação pela Funcional. Criei com Claude Code uma skill de teste de fluxo geral que mapeou 321 telas de um produto com mais de 20 anos, deu origem a 116 testes e2e declarativos e comparou versões de PHP, servindo de base para o refinamento dos tickets de migração. Também criei skills encadeadas que formam um fluxo agêntico de incidente → gestão de mudanças, com Jira via MCP e aprovação humana em cada etapa.",
        },
        "pedbot-pleno": {
          title: "Desenvolvedor Full Stack Pleno",
          period: "fev/2026 – set/2026",
          description:
            "Conduziu testes comparativos entre modelos da OpenAI e da Anthropic (Claude) e implementou RAG nos agentes de atendimento. A POC de agente construída para a DPSP evoluiu para contrato ativo, com redução de 50% no tempo de resposta dos agentes. Reduzi ~75% do custo por atendimento (R$0,68 → R$0,17) com prompt caching, reordenação de prompt e RAG.",
        },
        "pedbot-jr2": {
          title: "Desenvolvedor Júnior II",
          period: "jun/2025 – fev/2026",
          description:
            "Liderou a migração de function calling para agentes orquestrados com LangChain/LangGraph, com pipelines de extração de dados, validação e resolução de ambiguidade antes da execução de ações. Construiu a POC de agente para a DPSP e expandiu o atendimento para mais dois clientes.",
        },
        "pedbot-jr1": {
          title: "Desenvolvedor Júnior I",
          period: "jun/2024 – jun/2025",
          description:
            "Desenvolveu os primeiros chatbots de IA da empresa via function calling, atendendo o cliente Boehringer e uma rede de farmácias.",
        },
        "pedbot-estagio": {
          title: "Estagiário de Desenvolvimento",
          period: "out/2023 – jun/2024",
          description:
            "Base em React, TypeScript e JavaScript no desenvolvimento full stack, com os primeiros estudos em IA aplicada a produtos.",
        },
        "fiap-mba": {
          title: "AI Engineering & Multi Agents",
          period: "2026 – 2027",
          description:
            "MBA em andamento com foco em engenharia de agentes de IA multiagente.",
        },
        unimar: {
          title: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
          period: "2023 – 2025",
          description: "Graduação concluída em 2025.",
        },
        hospital: {
          title: "Suporte Técnico",
          period: "jan/2023 – jan/2024",
          description:
            "Queries SQL para extração e análise de dados e desenvolvimento de site institucional para consulta de exames e corpo médico.",
        },
      },
    },
    hackathon: {
      edition: "2ª edição",
      role: "Avaliador",
      description: [
        "No 2º Hackathon Pedbot Techxperience, em parceria com a UNIMAR, atuei como avaliador do evento: mais de 100 inscritos competiram para criar soluções de tecnologia aplicadas à área da saúde, resolvendo dores reais da empresa.",
        "Minha função foi acompanhar as equipes durante a competição e avaliar as soluções apresentadas, dando um ranking aos times com base no que eu via e ouvia ao longo do hackathon.",
        "Foi uma experiência muito positiva para conectar com talentos da região alunos querendo entrar na área de tecnologia e profissionais que já atuam nela.",
      ],
      photos: {
        avaliacao: "Avaliando equipes durante o Hackathon Pedbot Techxperience",
        equipe: "Camiseta da equipe Pedbot no evento",
      },
    },
    projects: {
      title: "Cases em produção",
      otherCases: "Mais cases",
      githubLink: "Mais código no GitHub",
      flow: {
        title: "Fluxo de testes na Funcional",
        screens: "telas mapeadas",
        tests: "testes e2e declarativos",
        comparison: "Comparação entre versões",
      },
      cost: {
        title: "Custo por atendimento",
        before: "Antes",
        after: "Depois",
        beforeValue: "R$ 0,68",
        afterValue: "R$ 0,17",
      },
      diagrams: {
        "whatsapp-ai": {
          title: "Fluxo do atendimento",
          steps: ["Mensagem no WhatsApp", "Agente LangChain", "Resposta no WhatsApp"],
          tools: "uso de ferramentas (tool calling)",
        },
        evals: {
          title: "Como cada cenário é validado",
          steps: ["Cenário de conversa", "Execução ponta a ponta", "Validação no estado do banco"],
        },
      },
      transport: {
        title: "Comunicação entre sistemas",
        flipOpen: "Ver antes e depois",
        flipBack: "Voltar",
        controlLabel: "Comparar a comunicação antes e depois da migração",
        note: "Esquema ilustrativo",
        systemA: "Sistema A",
        systemB: "Sistema B",
        before: {
          transport: "HTTP síncrono",
          request: "requisição",
          response: "resposta",
          summary: "Quem chama espera a resposta do outro sistema para seguir.",
        },
        after: {
          transport: "Mensageria assíncrona com RabbitMQ",
          broker: "mensageria assíncrona",
          summary: "As mensagens passam pelo RabbitMQ, sem que quem envia fique esperando a resposta.",
          detail: "Em conversas concorrentes, locks distribuídos no Redis e coalescing de mensagens evitam race conditions.",
        },
      },
      trace: {
        label: "Ver rastreamento técnico",
        example: "Exemplo ilustrativo do fluxo do agente",
        replay: "Destacar sequência",
        response: "resposta contextualizada",
        latency: "latência",
        status: "online · pronto para novos agentes",
      },
      stackLabels: { "E2E Testing": "Testes e2e" },
      featured: {
        "legacy-flow-testing": {
          name: "Skill de Teste de Fluxo — Produto Legado",
          description:
            "Skill criada com Claude Code na Funcional que percorreu e mapeou 321 telas de um produto com mais de 20 anos, gerou 116 testes e2e declarativos e comparou o comportamento entre versões de PHP. O estudo virou a base para o refinamento dos tickets de migração do time.",
          // Mesma descrição, reorganizada para o card (a LeticIA lê a descrição inteira acima).
          card: {
            context: "Produto com mais de 20 anos",
            lead: "Skill criada com Claude Code na Funcional que percorreu e mapeou 321 telas do produto legado, gerou 116 testes e2e declarativos e comparou o comportamento entre versões de PHP.",
            resultLabel: "Resultado",
            result: "O estudo virou a base para o refinamento dos tickets de migração do time.",
          },
        },
        "whatsapp-ai": {
          name: "Atendimento IA via WhatsApp",
          description:
            "Sistema de IA para automação de atendimento via WhatsApp para múltiplos clientes (DPSP, Boehringer, Indiana, Venâncio), com arquitetura de agentes em LangChain, tool calling, NLP e fluxos automatizados em produção.",
        },
        "projeto-maria": {
          name: "MarIA — Chatbot de Vendas via WhatsApp",
          description:
            "POC que substituiu um sistema legado (PHP/Laravel) por um chatbot de vendas com extração inteligente via LLM. Migrei a comunicação de HTTP síncrono para mensageria assíncrona (RabbitMQ), com locks distribuídos no Redis e coalescing de mensagens para evitar race conditions em conversas concorrentes, e extração de slots via LangGraph com validação e resolução de ambiguidade antes de agir. Depois, reduzi ~75% do custo por atendimento (R$0,68 → R$0,17) com prompt caching por caller, reordenação de prompt e RAG, elevando o cache hit de 82% para 93%.",
        },
        evals: {
          name: "MarIA Evals — Testes de Regressão Comportamental",
          description:
            "Framework próprio para garantir que mudanças no MarIA não quebrem comportamentos já validados, testando cenários de conversa reais de ponta a ponta e validando direto no estado do banco de dados — sem depender de LLM-as-judge.",
        },
      },
    },
    contact: {
      title: "Vamos conversar?",
      text: "Aberto a conversas sobre engenharia de IA, agentes e projetos.",
      ctaEmail: "Enviar e-mail",
    },
    chat: {
      status: "em treinamento",
      you: "Você",
      greeting: (firstName: string) =>
        `Olá! Eu sou a LeticIA, assistente virtual do ${firstName}. Só respondo perguntas sobre ele — experiência, projetos, skills. Pergunte à vontade!`,
      fallback1: (firstName: string) =>
        `Não consegui me conectar ao meu modelo agora. Tente de novo em instantes, ou fale direto com o ${firstName} pelo e-mail.`,
      fallback2:
        'Minha conexão falhou aqui. Enquanto isso, dá uma olhada na seção "Sobre" ou use os links em "Contato".',
      placeholder: "Pergunte algo…",
      messageLabel: "Mensagem",
      typingLabel: "Preparando resposta…",
      sendLabel: "Enviar mensagem",
      minimizeLabel: "Minimizar chat",
      clearLabel: "Limpar e fechar chat",
      openLabel: (name: string) => `Abrir chat com ${name}`,
      dialogLabel: (name: string) => `Chat com ${name}`,
    },
    common: {
      github: "GitHub",
      linkedin: "LinkedIn",
      email: "E-mail",
    },
  },
  en: {
    metaDescription:
      "AI Engineer — multi-agent systems and LLMs in production. Python · TypeScript · LangGraph · RAG · MCP",
    nav: {
      main: "Main navigation",
      menu: "Menu",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      skip: "Skip to content",
      darkTheme: "Dark theme",
      sobre: "About",
      skills: "Skills",
      experiencia: "Experience",
      hackathon: "Hackathon",
      projetos: "Projects",
      contato: "Contact",
    },
    hero: {
      role: "AI Engineer",
      tagline: "Python · TypeScript · LangGraph · RAG · MCP",
      summary:
        "AI Engineer focused on multi-agent systems and LLMs in production — from prototype to cost-optimized, with quality measured by evals.",
      ctaProjects: "View case studies",
      ctaContact: "Contact",
      ctaResume: "Résumé",
    },
    about: {
      title: "Who I am",
      highlightsLabel: "Highlights",
      highlights: [
        { value: "~3 years", label: "in the Funcional group, from intern to mid-level" },
        { value: "−75%", label: "cost per conversation on MarIA (R$ 0.68 → R$ 0.17)" },
        { value: "POC → contract", label: "the agent built for DPSP became a paying client" },
      ],
      paragraphs: [
        "I'm an AI Engineer specialized in AI agents and conversational systems with LLMs in production. Over about 3 years in the Funcional group, I grew from intern to mid-level at Pedbot, where I took WhatsApp chatbots from function calling to agents built with LangChain/LangGraph. Later, at Funcional, I applied agents (Claude Code + MCP) to a legacy product. Today I build AI solutions in Python.",
        "My path went through migrating support systems from simple function calling to agents orchestrated with LangChain and LangGraph, including pipelines for data extraction, validation and ambiguity resolution before automated actions run. I also built a proprietary behavioral regression testing framework to validate these agents in production — without relying on LLM-as-judge, validating directly against database state instead.",
        "On MarIA, a WhatsApp sales chatbot, I migrated system communication from synchronous HTTP to asynchronous messaging with RabbitMQ without impacting the user experience. I kept state consistent across concurrent conversations from the same user with Redis distributed locks and fast-message coalescing, avoiding race conditions. I built RESTful and GraphQL APIs with NestJS, plus VTEX e-commerce integrations, Docker/Docker Compose environments and New Relic monitoring.",
        "I also apply AI to QA: at Funcional, I built a Claude Code skill that mapped the screens of a legacy product and generated declarative e2e tests, and before that I automated tests for conversational flows with Claude Skills, simulating real end-to-end customer service.",
        "Technically, I have a solid foundation in TypeScript, JavaScript, Python, SQL, Node.js and NestJS, with hands-on experience in RAG, prompt engineering, comparative LLM evaluation (OpenAI and Anthropic/Claude) and asynchronous systems infrastructure at scale. I graduated in Systems Analysis and Development from UNIMAR (2025) and I'm currently pursuing an MBA in AI Engineering & Multi-Agents at FIAP.",
        "I believe my main strength is the combination of real technical progression — a POC I built turned into a paying client contract — and quality rigor: I'd rather validate AI agents directly against system state than trust one LLM judging another.",
      ],
    },
    skills: {
      title: "Stack & tools",
      categories: {
        languages: "Languages",
        ai: "AI and LLMs",
        backend: "Backend and frameworks",
        apis: "APIs",
        data: "Databases and ORM",
        testing: "Testing",
        quality: "Lint and quality",
        infra: "Infrastructure and DevOps",
        other: "Other tools",
        methodology: "Methodologies",
      },
      itemLabels: {},
    },
    experience: {
      title: "Experience & Education",
      legendLabel: "Entry types",
      badgeExperiencia: "Professional experience",
      badgeFormacao: "Academic education",
      items: {
        "vinna-ai": {
          title: "AI Engineer (Mid-level)",
          period: "Nov/2026 – present",
          description:
            "I build and evolve the company's AI solutions in Python, including a virtual assistant in production and an orchestrator of multiple AIs.",
        },
        funcional: {
          title: "Full Stack Developer (Mid-level)",
          period: "Sep/2026 – Nov/2026",
          description:
            "Reallocated from Pedbot after its incorporation by Funcional. With Claude Code, I built a general flow-testing skill that mapped 321 screens of a 20+-year-old product, gave rise to 116 declarative e2e tests and compared PHP versions, serving as the basis for refining the migration tickets. I also built chained skills that form an agentic incident → change-management flow, with Jira via MCP and human approval at every step.",
        },
        "pedbot-pleno": {
          title: "Mid-Level Full Stack Developer",
          period: "Feb 2026 – Sep 2026",
          description:
            "Ran comparative tests between OpenAI and Anthropic (Claude) models and implemented RAG in the support agents. The agent POC built for DPSP evolved into an active contract, cutting agent response time by 50%. Cut cost per conversation by ~75% (R$0.68 → R$0.17) with prompt caching, prompt reordering and RAG.",
        },
        "pedbot-jr2": {
          title: "Junior Developer II",
          period: "Jun 2025 – Feb 2026",
          description:
            "Led the migration from function calling to agents orchestrated with LangChain/LangGraph, with pipelines for data extraction, validation and ambiguity resolution before actions are executed. Built the agent POC for DPSP and expanded support to two more clients.",
        },
        "pedbot-jr1": {
          title: "Junior Developer I",
          period: "Jun 2024 – Jun 2025",
          description:
            "Built the company's first AI chatbots via function calling, supporting client Boehringer and a pharmacy chain.",
        },
        "pedbot-estagio": {
          title: "Development Intern",
          period: "Oct/2023 – Jun/2024",
          description:
            "Foundation in React, TypeScript and JavaScript on full stack development, with first studies in AI applied to products.",
        },
        "fiap-mba": {
          title: "AI Engineering & Multi Agents",
          period: "2026 – 2027",
          description: "MBA in progress focused on multi-agent AI engineering.",
        },
        unimar: {
          title: "Systems Analysis and Development (Technologist)",
          period: "2023 – 2025",
          description: "Graduated in 2025.",
        },
        hospital: {
          title: "Technical Support",
          period: "Jan/2023 – Jan/2024",
          description:
            "SQL queries for data extraction and analysis, and development of an institutional website for exam results and medical staff lookup.",
        },
      },
    },
    hackathon: {
      edition: "2nd edition",
      role: "Judge",
      description: [
        "At the 2nd Hackathon Pedbot Techxperience, in partnership with UNIMAR, I acted as a judge for the event: over 100 registered participants competed to build health-tech solutions addressing real company pain points.",
        "My role was to follow the teams throughout the competition and evaluate the solutions presented, ranking teams based on what I saw and heard during the hackathon.",
        "It was a great experience to connect with talent from the region — students looking to break into tech and professionals already working in the field.",
      ],
      photos: {
        avaliacao: "Judging teams during the Hackathon Pedbot Techxperience",
        equipe: "Pedbot team t-shirt at the event",
      },
    },
    projects: {
      title: "Case studies",
      otherCases: "More case studies",
      githubLink: "More code on GitHub",
      flow: {
        title: "Testing workflow at Funcional",
        screens: "screens mapped",
        tests: "declarative e2e tests",
        comparison: "Version comparison",
      },
      cost: {
        title: "Cost per conversation",
        before: "Before",
        after: "After",
        beforeValue: "R$ 0.68",
        afterValue: "R$ 0.17",
      },
      diagrams: {
        "whatsapp-ai": {
          title: "Support flow",
          steps: ["WhatsApp message", "LangChain agent", "WhatsApp reply"],
          tools: "tool calling",
        },
        evals: {
          title: "How each scenario is validated",
          steps: ["Conversation scenario", "End-to-end run", "Database state check"],
        },
      },
      transport: {
        title: "Communication between systems",
        flipOpen: "View before and after",
        flipBack: "Back to case",
        controlLabel: "Compare communication before and after the migration",
        note: "Illustrative diagram",
        systemA: "System A",
        systemB: "System B",
        before: {
          transport: "Synchronous HTTP",
          request: "request",
          response: "response",
          summary: "The caller waits for the other system's response before moving on.",
        },
        after: {
          transport: "Asynchronous messaging with RabbitMQ",
          broker: "asynchronous messaging",
          summary: "Messages go through RabbitMQ, so the sender doesn't wait for a response.",
          detail: "In concurrent conversations, Redis distributed locks and message coalescing prevent race conditions.",
        },
      },
      trace: {
        label: "View technical trace",
        example: "Illustrative example of the agent workflow",
        replay: "Highlight sequence",
        response: "contextual response",
        latency: "latency",
        status: "online · ready for new agents",
      },
      stackLabels: {},
      featured: {
        "legacy-flow-testing": {
          name: "Flow-Testing Skill — Legacy Product",
          description:
            "Skill built with Claude Code at Funcional that crawled and mapped 321 screens of a 20+-year-old product, generated 116 declarative e2e tests and compared behavior across PHP versions. The study became the basis for refining the team's migration tickets.",
          card: {
            context: "20+-year-old product",
            lead: "Skill built with Claude Code at Funcional that crawled and mapped 321 screens of the legacy product, generated 116 declarative e2e tests and compared behavior across PHP versions.",
            resultLabel: "Outcome",
            result: "The study became the basis for refining the team's migration tickets.",
          },
        },
        "whatsapp-ai": {
          name: "AI-powered WhatsApp Support",
          description:
            "AI system for automating WhatsApp customer support for multiple clients (DPSP, Boehringer, Indiana, Venâncio), with a LangChain agent architecture, tool calling, NLP and automated flows in production.",
        },
        "projeto-maria": {
          name: "MarIA — WhatsApp Sales Chatbot",
          description:
            "POC that replaced a legacy PHP/Laravel system with a sales chatbot featuring intelligent LLM-based extraction. Migrated communication from synchronous HTTP to asynchronous messaging (RabbitMQ), with Redis distributed locks and message coalescing to avoid race conditions in concurrent conversations, and LangGraph-driven slot extraction with validation and ambiguity resolution before acting. Later, I cut cost per conversation by ~75% (R$0.68 → R$0.17) with per-caller prompt caching, prompt reordering and RAG, raising the cache hit rate from 82% to 93%.",
        },
        evals: {
          name: "MarIA Evals — Behavioral Regression Testing",
          description:
            "Proprietary framework ensuring changes to MarIA don't break already-validated behaviors, testing real end-to-end conversation scenarios and validating directly against database state — without relying on LLM-as-judge.",
        },
      },
    },
    contact: {
      title: "Let's talk?",
      text: "Open to conversations about AI engineering, agents and projects.",
      ctaEmail: "Send email",
    },
    chat: {
      status: "in training",
      you: "You",
      greeting: (firstName: string) =>
        `Hi! I'm LeticIA, ${firstName}'s virtual assistant. I only answer questions about him — experience, projects, skills. Ask away!`,
      fallback1: (firstName: string) =>
        `I couldn't reach my model right now. Try again in a moment, or reach out to ${firstName} directly by e-mail.`,
      fallback2:
        'My connection failed here. Meanwhile, check out "About" or use the links in "Contact".',
      placeholder: "Ask something…",
      messageLabel: "Message",
      typingLabel: "Preparing a reply…",
      sendLabel: "Send message",
      minimizeLabel: "Minimize chat",
      clearLabel: "Clear and close chat",
      openLabel: (name: string) => `Open chat with ${name}`,
      dialogLabel: (name: string) => `Chat with ${name}`,
    },
    common: {
      github: "GitHub",
      linkedin: "LinkedIn",
      email: "Email",
    },
  },
} as const;

export type Translations = (typeof translations)[Lang];
