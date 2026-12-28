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
      language: "Idioma",
      sobre: "Sobre",
      skills: "Skills",
      experiencia: "Experiência",
      hackathon: "Hackathon",
      projetos: "Projetos",
      contato: "Contato",
    },
    hero: {
      role: "AI Engineer",
      summary:
        "Focado em sistemas multiagentes e LLMs em produção, do protótipo ao custo otimizado, com qualidade medida por evals.",
      ctaProjects: "Ver cases",
      ctaContact: "Contato",
      ctaResume: "Currículo",
      place: "Brasil, remoto",
      pauseMotion: "Pausar partículas",
      playMotion: "Animar partículas",
    },
    results: {
      title: "Resultados em produção",
      items: {
        cost: { label: "Custo por atendimento", before: "R$\u00a00,68", after: "R$\u00a00,17" },
        time: { label: "Tempo de resposta", before: "3 min", after: "1 min 30 s" },
        cache: { label: "Acerto do cache", before: "82%", after: "93%" },
        quality: { label: "Concordância de qualidade", before: "meta 97%", after: "97,9%" },
      },
    },
    // Assuntos da nuvem de pontos da abertura.
    topics: {
      agents: "Agentes",
      rag: "RAG",
      evals: "Evals",
      mcp: "MCP",
      queues: "Mensageria",
      cost: "Custo",
      e2e: "Testes e2e",
      career: "Trajetória",
    },
    about: {
      title: "Quem sou eu",
      // Frase de abertura e os assuntos que ela puxa (a LeticIA lê tudo).
      lead: "Sou AI Engineer, especializado em agentes de IA e sistemas conversacionais com LLMs em produção.",
      topics: [
        {
          title: "Trajetória",
          text: "Em cerca de 3 anos no grupo Funcional, cresci de estagiário a pleno na Pedbot, onde levei os chatbots de WhatsApp de function calling para agentes com LangChain/LangGraph. Depois, já na Funcional, apliquei agentes (Claude Code + MCP) a um produto legado. Hoje desenvolvo soluções de IA em Python.",
        },
        {
          title: "De function calling a agentes",
          text: "Minha trajetória passou por migrar sistemas de atendimento de function calling simples para agentes orquestrados com LangChain e LangGraph, incluindo pipelines de extração de dados, validação e resolução de ambiguidade antes da execução de ações automatizadas. Construí também um framework próprio de testes de regressão comportamental para validar esses agentes em produção, sem depender de LLM-as-judge, com validação direta no estado do banco de dados.",
        },
        {
          title: "MarIA em produção",
          text: "No MarIA, chatbot de vendas via WhatsApp, migrei a comunicação entre sistemas de HTTP síncrono para mensageria assíncrona com RabbitMQ, sem impactar a experiência do usuário. Garanti consistência de estado em conversas concorrentes do mesmo usuário com locks distribuídos no Redis e coalescing de mensagens rápidas, evitando race conditions. Construí APIs RESTful e GraphQL com NestJS, além de integrações VTEX para e-commerce, ambientes com Docker/Docker Compose e monitoramento com New Relic.",
        },
        {
          title: "IA aplicada a testes",
          text: "Também aplico IA a QA: na Funcional, criei com Claude Code uma skill que mapeou as telas de um produto legado e gerou testes e2e declarativos, e antes disso automatizei testes de fluxos conversacionais com Claude Skills, simulando atendimento real de ponta a ponta.",
        },
        {
          title: "Base técnica",
          text: "Tecnicamente, tenho base sólida em TypeScript, JavaScript, Python, SQL, Node.js e NestJS, com experiência prática em RAG, prompt engineering, avaliação comparativa entre LLMs (OpenAI e Anthropic/Claude) e infraestrutura de sistemas assíncronos em escala. Sou graduado em Análise e Desenvolvimento de Sistemas pela UNIMAR (2025) e atualmente curso o MBA em AI Engineering & Multi-Agents pela FIAP.",
        },
        {
          title: "O que me diferencia",
          text: "Acredito que meu principal diferencial é a combinação entre progressão técnica real, uma POC que construí virou contrato de cliente pagante, e rigor de qualidade: prefiro validar agentes de IA direto no estado do sistema a confiar em outra LLM julgando a própria LLM.",
        },
      ],
      facts: [
        { label: "Hoje", value: "AI Engineer Pleno na Vinna AI" },
        { label: "Antes", value: "~3 anos no grupo Funcional, de estagiário a pleno" },
        { label: "Em contrato", value: "O agente criado para a DPSP virou cliente pagante" },
        { label: "Formação", value: "MBA em AI Engineering & Multi Agents, FIAP (em andamento)" },
        { label: "Idiomas", value: "Português nativo, inglês B1" },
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
      usedIn: "Ver onde usei",
      all: "Tudo",
      cases: { flow: "Testes de fluxo", maria: "MarIA", whatsapp: "WhatsApp", evals: "MarIA Evals" },
    },
    experience: {
      title: "Experiência & Formação",
      badgeExperiencia: "Experiência profissional",
      badgeFormacao: "Formação acadêmica",
      items: {
        "vinna-ai": {
          title: "AI Engineer Pleno",
          period: "nov/2026 a atual",
          description:
            "Desenvolvo e evoluo as soluções de IA da empresa em Python, incluindo um assistente virtual em produção e um orquestrador de múltiplas IAs.",
        },
        funcional: {
          title: "Desenvolvedor Full Stack Pleno",
          period: "set/2026 a nov/2026",
          description:
            "Realocado da Pedbot após a incorporação pela Funcional. Criei com Claude Code uma skill de teste de fluxo geral que mapeou 321 telas de um produto com mais de 20 anos, deu origem a 116 testes e2e declarativos e comparou versões de PHP, servindo de base para o refinamento dos tickets de migração. Também criei skills encadeadas que formam um fluxo agêntico de incidente → gestão de mudanças, com Jira via MCP e aprovação humana em cada etapa.",
        },
        "pedbot-pleno": {
          title: "Desenvolvedor Full Stack Pleno",
          period: "fev/2026 a set/2026",
          description:
            "Conduziu testes comparativos entre modelos da OpenAI e da Anthropic (Claude) e implementou RAG nos agentes de atendimento. A POC de agente construída para a DPSP evoluiu para contrato ativo, com redução de 50% no tempo de resposta dos agentes. Reduzi ~75% do custo por atendimento (R$\u00a00,68 → R$\u00a00,17) com prompt caching, reordenação de prompt e RAG.",
        },
        "pedbot-jr2": {
          title: "Desenvolvedor Júnior II",
          period: "jun/2025 a fev/2026",
          description:
            "Liderou a migração de function calling para agentes orquestrados com LangChain/LangGraph, com pipelines de extração de dados, validação e resolução de ambiguidade antes da execução de ações. Construiu a POC de agente para a DPSP e expandiu o atendimento para mais dois clientes.",
        },
        "pedbot-jr1": {
          title: "Desenvolvedor Júnior I",
          period: "jun/2024 a jun/2025",
          description:
            "Desenvolveu os primeiros chatbots de IA da empresa via function calling, atendendo o cliente Boehringer e uma rede de farmácias.",
        },
        "pedbot-estagio": {
          title: "Estagiário de Desenvolvimento",
          period: "out/2023 a jun/2024",
          description:
            "Base em React, TypeScript e JavaScript no desenvolvimento full stack, com os primeiros estudos em IA aplicada a produtos.",
        },
        "fiap-mba": {
          title: "AI Engineering & Multi Agents",
          period: "2026 a 2027",
          description:
            "MBA em andamento com foco em engenharia de agentes de IA multiagente.",
        },
        unimar: {
          title: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
          period: "2023 a 2025",
          description: "Graduação concluída em 2025.",
        },
        hospital: {
          title: "Suporte Técnico",
          period: "jan/2023 a jan/2024",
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
        "Foi uma experiência muito positiva para conectar com talentos da região, alunos querendo entrar na área de tecnologia e profissionais que já atuam nela.",
      ],
      photos: {
        avaliacao: "Avaliando equipes durante o Hackathon Pedbot Techxperience",
        equipe: "Camiseta da equipe Pedbot no evento",
      },
    },
    projects: {
      title: "Cases em produção",
      githubLink: "Mais código no GitHub",
      storyLabels: { challenge: "Desafio", work: "O que fiz", result: "Resultado" },
      flow: {
        screens: "telas mapeadas",
        tests: "testes e2e declarativos",
        eachScreen: "Cada quadrado é uma tela mapeada.",
        eachTest: "Cada ponto é um teste e2e.",
      },
      cost: {
        title: "Custo por atendimento",
        before: "Antes",
        after: "Depois",
        beforeValue: "R$\u00a00,68",
        afterValue: "R$\u00a00,17",
        eachDot: "Cada ponto vale R$\u00a00,01. O que ficou aceso é o custo de hoje.",
        heading: "O mesmo atendimento, por um quarto do custo",
        how: ["Prompt caching por caller", "Reordenação de prompt", "RAG"],
        detail:
          "Só o cache elevou o acerto de 82% para 93% e cortou 30,6% do custo por chamada, com 97,9% de concordância de qualidade contra uma meta de 97%.",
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
      // As três fases da MarIA. As barras ficam em src/data/messageTrace.ts.
      messageTrace: {
        challenge: "Trocar um sistema legado (PHP/Laravel) por um chatbot de vendas no WhatsApp.",
        title: "Uma mensagem, do início ao fim",
        note: "Esquema ilustrativo, sem tempos reais",
        controlLabel: "Fases da comunicação entre sistemas",
        stages: [
          { title: "HTTP síncrono", text: "Quem chama espera a resposta do outro sistema para seguir." },
          {
            title: "Fila com RabbitMQ",
            text: "As mensagens passam pelo RabbitMQ, sem que quem envia fique esperando a resposta. Em conversas concorrentes, locks distribuídos no Redis e coalescing de mensagens evitam race conditions.",
          },
          {
            title: "Agente com LangGraph",
            text: "O agente extrai os dados da conversa, valida e resolve ambiguidade antes de agir. Só então responde.",
          },
        ],
        tones: { model: "Modelo", tool: "Ferramenta", data: "Dados", quality: "Qualidade" },
        lanes: { systemA: "Sistema A", systemB: "Sistema B", validation: "Validação", reply: "Resposta" },
        labels: {
          sends: "envia",
          waiting: "esperando",
          processes: "processa",
          continues: "continua",
          free: "livre para a próxima",
          holds: "guarda",
          locksChat: "trava a conversa",
          message: "mensagem",
          queue: "fila",
          lock: "trava",
          extracts: "extrai os dados",
          checks: "confere",
          context: "busca contexto",
          answers: "responde",
        },
      },
      // Etapas do case "Do incidente à mudança".
      pipeline: {
        label: "Etapas do sistema de agentes",
        steps: ["Detecta", "Diagnostica", "Implementa", "Testa", "Documenta"],
        gate: "aprovação humana",
      },
      trace: {
        label: "Ver rastreamento técnico",
        example: "Exemplo ilustrativo do fluxo do agente",
        response: "resposta contextualizada",
        latency: "latência",
        status: "online · pronto para novos agentes",
      },
      stackLabels: { "E2E Testing": "Testes e2e" },
      featured: {
        "legacy-flow-testing": {
          name: "Skill de Teste de Fluxo: Produto Legado",
          challenge: "Um produto com mais de 20 anos precisava migrar para uma versão recente do PHP.",
          work: "Skill criada com Claude Code na Funcional que percorreu e mapeou 321 telas do produto legado, gerou 116 testes e2e declarativos e comparou o comportamento entre versões de PHP.",
          result:
            "Com a automação, o time migrou o produto em 3 dias. Os testes rodam em cerca de 1 minuto, sem consumir tokens. O estudo virou a base para o refinamento dos tickets de migração do time.",
        },
        "incident-to-change": {
          name: "Do incidente à mudança, com aprovação humana",
          challenge: "Automatizar a sustentação do produto sem tirar as pessoas da decisão.",
          work: "Projetei um sistema de agentes com Claude Code e MCP. Um monitor com Claude Haiku detecta incidentes sem dono, e skills encadeadas diagnosticam, implementam, testam e documentam a correção.",
          result: "Cada ação passa por aprovação humana. O sistema custa cerca de US$ 4 por mês.",
        },
        "whatsapp-ai": {
          name: "Atendimento IA via WhatsApp",
          description:
            "Sistema de IA para automação de atendimento via WhatsApp para múltiplos clientes (DPSP, Boehringer, Indiana, Venâncio), com arquitetura de agentes em LangChain, tool calling, NLP e fluxos automatizados em produção.",
          numbers: [
            { value: "1.000+", label: "atendimentos por dia" },
            { value: "30+", label: "farmácias" },
          ],
        },
        "projeto-maria": {
          name: "MarIA: Chatbot de Vendas via WhatsApp",
          description:
            "POC que substituiu um sistema legado (PHP/Laravel) por um chatbot de vendas com extração inteligente via LLM. Migrei a comunicação de HTTP síncrono para mensageria assíncrona (RabbitMQ), com locks distribuídos no Redis e coalescing de mensagens para evitar race conditions em conversas concorrentes, e extração de slots via LangGraph com validação e resolução de ambiguidade antes de agir. Depois, reduzi ~75% do custo por atendimento (R$\u00a00,68 → R$\u00a00,17) com prompt caching por caller, reordenação de prompt e RAG, elevando o cache hit de 82% para 93%.",
        },
        evals: {
          name: "MarIA Evals: Testes de Regressão Comportamental",
          description:
            "Framework próprio para garantir que mudanças no MarIA não quebrem comportamentos já validados, testando cenários de conversa reais de ponta a ponta e validando direto no estado do banco de dados, sem depender de LLM-as-judge.",
          conclusion: "Roda no CI, e cada issue vira um caso de teste.",
        },
      },
    },
    contact: {
      title: "Vamos conversar?",
      text: "Aberto a conversas sobre engenharia de IA, agentes e projetos.",
      ctaEmail: "Enviar e-mail",
      resume: { pt: "Currículo em português", en: "Currículo em inglês" },
    },
    chat: {
      status: "Assistente do Vinicius",
      ask: "Perguntar à LeticIA",
      greeting:
        "Olá! Eu sou a LeticIA, assistente virtual do Vinicius. Respondo sobre experiência, projetos e skills dele. Pergunte à vontade!",
      fallback1:
        "Não consegui me conectar ao meu modelo agora. Tente de novo em instantes, ou fale direto com o Vinicius pelo e-mail.",
      fallback2:
        'Minha conexão falhou aqui. Enquanto isso, dá uma olhada na seção "Sobre" ou use os links em "Contato".',
      suggestions: ["Como o custo caiu 75%?", "Como ele testa agentes de IA?", "Onde ele trabalha hoje?"],
      heroPlaceholder: "Pergunte sobre o meu trabalho",
      heroSubmit: "Perguntar",
      placeholder: "Pergunte algo",
      send: "Enviar mensagem",
      waiting: "Preparando resposta",
      you: "Você",
      log: "Conversa com a LeticIA",
      clear: "Limpar",
      clearLabel: "Limpar conversa",
      close: "Fechar chat",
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
      language: "Language",
      sobre: "About",
      skills: "Skills",
      experiencia: "Experience",
      hackathon: "Hackathon",
      projetos: "Projects",
      contato: "Contact",
    },
    hero: {
      role: "AI Engineer",
      summary:
        "Focused on multi-agent systems and LLMs in production, from prototype to cost-optimized, with quality measured by evals.",
      ctaProjects: "View case studies",
      ctaContact: "Contact",
      ctaResume: "Résumé",
      place: "Brazil, remote",
      pauseMotion: "Pause particles",
      playMotion: "Play particles",
    },
    results: {
      title: "Results in production",
      items: {
        cost: { label: "Cost per conversation", before: "R$\u00a00.68", after: "R$\u00a00.17" },
        time: { label: "Response time", before: "3 min", after: "1 min 30 s" },
        cache: { label: "Cache hit rate", before: "82%", after: "93%" },
        quality: { label: "Quality agreement", before: "97% target", after: "97.9%" },
      },
    },
    // Assuntos da nuvem de pontos da abertura.
    topics: {
      agents: "Agents",
      rag: "RAG",
      evals: "Evals",
      mcp: "MCP",
      queues: "Messaging",
      cost: "Cost",
      e2e: "E2E tests",
      career: "Career",
    },
    about: {
      title: "Who I am",
      // Frase de abertura e os assuntos que ela puxa (a LeticIA lê tudo).
      lead: "I'm an AI Engineer specialized in AI agents and conversational systems with LLMs in production.",
      topics: [
        {
          title: "Path",
          text: "Over about 3 years in the Funcional group, I grew from intern to mid-level at Pedbot, where I took WhatsApp chatbots from function calling to agents built with LangChain/LangGraph. Later, at Funcional, I applied agents (Claude Code + MCP) to a legacy product. Today I build AI solutions in Python.",
        },
        {
          title: "From function calling to agents",
          text: "My path went through migrating support systems from simple function calling to agents orchestrated with LangChain and LangGraph, including pipelines for data extraction, validation and ambiguity resolution before automated actions run. I also built a proprietary behavioral regression testing framework to validate these agents in production, without relying on LLM-as-judge, validating directly against database state instead.",
        },
        {
          title: "MarIA in production",
          text: "On MarIA, a WhatsApp sales chatbot, I migrated system communication from synchronous HTTP to asynchronous messaging with RabbitMQ without impacting the user experience. I kept state consistent across concurrent conversations from the same user with Redis distributed locks and fast-message coalescing, avoiding race conditions. I built RESTful and GraphQL APIs with NestJS, plus VTEX e-commerce integrations, Docker/Docker Compose environments and New Relic monitoring.",
        },
        {
          title: "AI applied to testing",
          text: "I also apply AI to QA: at Funcional, I built a Claude Code skill that mapped the screens of a legacy product and generated declarative e2e tests, and before that I automated tests for conversational flows with Claude Skills, simulating real end-to-end customer service.",
        },
        {
          title: "Technical base",
          text: "Technically, I have a solid foundation in TypeScript, JavaScript, Python, SQL, Node.js and NestJS, with hands-on experience in RAG, prompt engineering, comparative LLM evaluation (OpenAI and Anthropic/Claude) and asynchronous systems infrastructure at scale. I graduated in Systems Analysis and Development from UNIMAR (2025) and I'm currently pursuing an MBA in AI Engineering & Multi-Agents at FIAP.",
        },
        {
          title: "What sets me apart",
          text: "I believe my main strength is the combination of real technical progression, a POC I built turned into a paying client contract, and quality rigor: I'd rather validate AI agents directly against system state than trust one LLM judging another.",
        },
      ],
      facts: [
        { label: "Today", value: "AI Engineer (Mid-level) at Vinna AI" },
        { label: "Before", value: "~3 years in the Funcional group, from intern to mid-level" },
        { label: "Under contract", value: "The agent built for DPSP became a paying client" },
        { label: "Education", value: "MBA in AI Engineering & Multi-Agents, FIAP (in progress)" },
        { label: "Languages", value: "Portuguese (native), English B1" },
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
      usedIn: "See where I used it",
      all: "All",
      cases: { flow: "Flow testing", maria: "MarIA", whatsapp: "WhatsApp", evals: "MarIA Evals" },
    },
    experience: {
      title: "Experience & Education",
      badgeExperiencia: "Professional experience",
      badgeFormacao: "Academic education",
      items: {
        "vinna-ai": {
          title: "AI Engineer (Mid-level)",
          period: "Nov/2026 to present",
          description:
            "I build and evolve the company's AI solutions in Python, including a virtual assistant in production and an orchestrator of multiple AIs.",
        },
        funcional: {
          title: "Full Stack Developer (Mid-level)",
          period: "Sep/2026 to Nov/2026",
          description:
            "Reallocated from Pedbot after its incorporation by Funcional. With Claude Code, I built a general flow-testing skill that mapped 321 screens of a 20+-year-old product, gave rise to 116 declarative e2e tests and compared PHP versions, serving as the basis for refining the migration tickets. I also built chained skills that form an agentic incident → change-management flow, with Jira via MCP and human approval at every step.",
        },
        "pedbot-pleno": {
          title: "Mid-Level Full Stack Developer",
          period: "Feb 2026 to Sep 2026",
          description:
            "Ran comparative tests between OpenAI and Anthropic (Claude) models and implemented RAG in the support agents. The agent POC built for DPSP evolved into an active contract, cutting agent response time by 50%. Cut cost per conversation by ~75% (R$\u00a00.68 → R$\u00a00.17) with prompt caching, prompt reordering and RAG.",
        },
        "pedbot-jr2": {
          title: "Junior Developer II",
          period: "Jun 2025 to Feb 2026",
          description:
            "Led the migration from function calling to agents orchestrated with LangChain/LangGraph, with pipelines for data extraction, validation and ambiguity resolution before actions are executed. Built the agent POC for DPSP and expanded support to two more clients.",
        },
        "pedbot-jr1": {
          title: "Junior Developer I",
          period: "Jun 2024 to Jun 2025",
          description:
            "Built the company's first AI chatbots via function calling, supporting client Boehringer and a pharmacy chain.",
        },
        "pedbot-estagio": {
          title: "Development Intern",
          period: "Oct/2023 to Jun/2024",
          description:
            "Foundation in React, TypeScript and JavaScript on full stack development, with first studies in AI applied to products.",
        },
        "fiap-mba": {
          title: "AI Engineering & Multi Agents",
          period: "2026 to 2027",
          description: "MBA in progress focused on multi-agent AI engineering.",
        },
        unimar: {
          title: "Systems Analysis and Development (Technologist)",
          period: "2023 to 2025",
          description: "Graduated in 2025.",
        },
        hospital: {
          title: "Technical Support",
          period: "Jan/2023 to Jan/2024",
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
        "It was a great experience to connect with talent from the region, students looking to break into tech and professionals already working in the field.",
      ],
      photos: {
        avaliacao: "Judging teams during the Hackathon Pedbot Techxperience",
        equipe: "Pedbot team t-shirt at the event",
      },
    },
    projects: {
      title: "Case studies",
      githubLink: "More code on GitHub",
      storyLabels: { challenge: "Challenge", work: "What I did", result: "Outcome" },
      flow: {
        screens: "screens mapped",
        tests: "declarative e2e tests",
        eachScreen: "Each square is a mapped screen.",
        eachTest: "Each dot is an e2e test.",
      },
      cost: {
        title: "Cost per conversation",
        before: "Before",
        after: "After",
        beforeValue: "R$\u00a00.68",
        afterValue: "R$\u00a00.17",
        eachDot: "Each dot is worth R$\u00a00.01. What stays lit is today's cost.",
        heading: "The same conversation at a quarter of the cost",
        how: ["Per-caller prompt caching", "Prompt reordering", "RAG"],
        detail:
          "Caching alone raised the hit rate from 82% to 93% and cut cost per call by 30.6%, with 97.9% quality agreement against a 97% target.",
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
      // As três fases da MarIA. As barras ficam em src/data/messageTrace.ts.
      messageTrace: {
        challenge: "Replace a legacy PHP/Laravel system with a WhatsApp sales chatbot.",
        title: "One message, start to finish",
        note: "Illustrative diagram, not real timings",
        controlLabel: "Stages of the communication between systems",
        stages: [
          { title: "Synchronous HTTP", text: "The caller waits for the other system's response before moving on." },
          {
            title: "Queue with RabbitMQ",
            text: "Messages go through RabbitMQ, so the sender doesn't wait for a response. In concurrent conversations, Redis distributed locks and message coalescing prevent race conditions.",
          },
          {
            title: "Agent with LangGraph",
            text: "The agent extracts data from the conversation, validates it and resolves ambiguity before acting. Only then does it reply.",
          },
        ],
        tones: { model: "Model", tool: "Tool", data: "Data", quality: "Quality" },
        lanes: { systemA: "System A", systemB: "System B", validation: "Validation", reply: "Reply" },
        labels: {
          sends: "sends",
          waiting: "waiting",
          processes: "processes",
          continues: "continues",
          free: "free for the next one",
          holds: "holds",
          locksChat: "locks the chat",
          message: "message",
          queue: "queue",
          lock: "lock",
          extracts: "extracts data",
          checks: "checks",
          context: "finds context",
          answers: "answers",
        },
      },
      // Etapas do case "Do incidente à mudança".
      pipeline: {
        label: "Steps of the agent system",
        steps: ["Detects", "Diagnoses", "Implements", "Tests", "Documents"],
        gate: "human approval",
      },
      trace: {
        label: "View technical trace",
        example: "Illustrative example of the agent workflow",
        response: "contextual response",
        latency: "latency",
        status: "online · ready for new agents",
      },
      stackLabels: {},
      featured: {
        "legacy-flow-testing": {
          name: "Flow-Testing Skill: Legacy Product",
          challenge: "A 20+-year-old product had to move to a recent PHP version.",
          work: "Skill built with Claude Code at Funcional that crawled and mapped 321 screens of the legacy product, generated 116 declarative e2e tests and compared behavior across PHP versions.",
          result:
            "With the automation, the team migrated the product in 3 days. The tests run in about 1 minute and consume no tokens. The study became the basis for refining the team's migration tickets.",
        },
        "incident-to-change": {
          name: "From incident to change, with human approval",
          challenge: "Automate product support without taking people out of the decision.",
          work: "I designed an agent system with Claude Code and MCP. A Claude Haiku monitor detects unassigned incidents, and chained skills diagnose, implement, test and document the fix.",
          result: "Every action goes through human approval. The system costs about US$ 4 a month.",
        },
        "whatsapp-ai": {
          name: "AI-powered WhatsApp Support",
          description:
            "AI system for automating WhatsApp customer support for multiple clients (DPSP, Boehringer, Indiana, Venâncio), with a LangChain agent architecture, tool calling, NLP and automated flows in production.",
          numbers: [
            { value: "1,000+", label: "conversations a day" },
            { value: "30+", label: "pharmacies" },
          ],
        },
        "projeto-maria": {
          name: "MarIA: WhatsApp Sales Chatbot",
          description:
            "POC that replaced a legacy PHP/Laravel system with a sales chatbot featuring intelligent LLM-based extraction. Migrated communication from synchronous HTTP to asynchronous messaging (RabbitMQ), with Redis distributed locks and message coalescing to avoid race conditions in concurrent conversations, and LangGraph-driven slot extraction with validation and ambiguity resolution before acting. Later, I cut cost per conversation by ~75% (R$\u00a00.68 → R$\u00a00.17) with per-caller prompt caching, prompt reordering and RAG, raising the cache hit rate from 82% to 93%.",
        },
        evals: {
          name: "MarIA Evals: Behavioral Regression Testing",
          description:
            "Proprietary framework ensuring changes to MarIA don't break already-validated behaviors, testing real end-to-end conversation scenarios and validating directly against database state, without relying on LLM-as-judge.",
          conclusion: "Runs in CI, and every issue becomes a test case.",
        },
      },
    },
    contact: {
      title: "Let's talk?",
      text: "Open to conversations about AI engineering, agents and projects.",
      ctaEmail: "Send email",
      resume: { pt: "Résumé in Portuguese", en: "Résumé in English" },
    },
    chat: {
      status: "Vinicius's assistant",
      ask: "Ask LeticIA",
      greeting:
        "Hi! I'm LeticIA, Vinicius's virtual assistant. I answer questions about his experience, projects and skills. Ask away!",
      fallback1:
        "I couldn't reach my model right now. Try again in a moment, or reach out to Vinicius directly by e-mail.",
      fallback2:
        'My connection failed here. Meanwhile, check out "About" or use the links in "Contact".',
      suggestions: ["How did cost drop 75%?", "How does he test AI agents?", "Where does he work today?"],
      heroPlaceholder: "Ask about my work",
      heroSubmit: "Ask",
      placeholder: "Ask something",
      send: "Send message",
      waiting: "Preparing a reply",
      you: "You",
      log: "Conversation with LeticIA",
      clear: "Clear",
      clearLabel: "Clear conversation",
      close: "Close chat",
    },
  },
} as const;

export type Translations = (typeof translations)[Lang];
