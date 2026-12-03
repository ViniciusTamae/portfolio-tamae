# Portfólio — Vinicius Tamae

Site de portfólio pessoal construído com **React + Vite + TypeScript**, temas claro e escuro, apresentando bio, skills, experiência/formação, projetos (cases manuais + link para o GitHub) e contato.

## Rodando localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:5173`.

> Prévia local já configurada nesta máquina: use exclusivamente `http://localhost:8080/`. Ela roda o Vite sobre esta cópia (reflete as edições) e já responde a LeticIA em `/api/chat`.

## Build de produção

```bash
npm run build
npm run preview
```

## Estrutura

```text
api/chat.ts                 função serverless da LeticIA (/api/chat); lê src/data e src/i18n
public/                     arquivos servidos como estão (currículos PDF, fontes, favicon)
src/
  main.tsx                  entrada do Vite
  app/App.tsx               composição da página (ordem das seções, chat)
  features/
    portfolio/
      sections/             Hero, About, Projects, Experience, Skills, Hackathon, Contact (TSX + CSS)
      components/           peças só do portfólio (AgentTrace, CountUp, PortraitFrame)
      hooks/                useInView, useScrollReveal, useTimelineProgress
    leticia/                ChatWidget (TSX + CSS) e chamada HTTP a /api/chat
  components/
    layout/                 Header e Footer
    ui/icons.tsx            ícones usados em várias áreas
  hooks/                    hooks compartilhados (useTheme, useActiveSection)
  data/                     conteúdo do site (também usado por api/chat.ts)
  i18n/                     textos PT/EN e contexto de idioma
  assets/                   imagens importadas pelo código
  styles/global.css         tokens de cor (claro/escuro), fontes e estilos base
```

## Editando o conteúdo

- `src/data/profile.ts` — nome, bio, skills, links sociais, currículos por idioma, timeline de experiência/formação.
- `src/data/projects.ts` — cases em destaque.
- `src/data/hackathon.ts` — seção do hackathon.
- `src/i18n/translations.ts` — textos fixos da interface em PT e EN.

A lista automática de repositórios do GitHub saiu: a seção de projetos mostra só um link para o perfil (`profile.github`).

## Docker

Build e execução da versão de produção (Nginx servindo o build estático):

```bash
docker compose up --build web
```

Acesse `http://localhost:8080`.

Ambiente de desenvolvimento com hot reload dentro do container:

```bash
docker compose --profile dev up --build dev
```

Acesse `http://localhost:5173`.

## Deploy no GitHub Pages

O workflow `.github/workflows/deploy.yml` builda e publica o site automaticamente a cada push na branch `main`, usando o nome do repositório como `base` path. Ative o GitHub Pages do repositório com a origem "GitHub Actions" em Settings → Pages.

> ⚠️ O GitHub Pages só serve arquivos estáticos — o chat com IA (seção abaixo) **não funciona** nesse deploy, porque ele depende de uma função serverless. Para ter o chat funcionando, publique (também) na Vercel.

## Chat com IA (`leticia.chat`)

O widget de chat no canto inferior direito é a **LeticIA**, assistente que conversa com um modelo de IA (Google Gemini, `gemini-flash-lite-latest` — variante leve, com cota gratuita maior) respondendo só com base nos dados reais do portfólio (`src/data/*.ts`) — sem fine-tuning, o contexto e os guardrails (escopo travado em falar só sobre o Vinicius, proibido gerar código/opiniões, resistente a jailbreak) ficam no prompt de sistema em `api/chat.ts`. Se a API não responder, o widget cai automaticamente numa resposta de reserva.

**Testando localmente (sem precisar de conta na Vercel):**

```bash
cp .env.example .env.local
# cole sua GEMINI_API_KEY em .env.local
npm run dev
```

Pronto — `npm run dev` sozinho já responde de verdade em `/api/chat`. Isso funciona graças a um plugin do Vite (`vite.config.ts`) que roda a mesma função `api/chat.ts` dentro do servidor de dev, só para desenvolvimento local; em produção quem roda é a função serverless de verdade, sem esse plugin.

**Publicando de vez (com o chat funcionando pra qualquer visitante):**

1. Crie uma chave de API gratuita em [aistudio.google.com/apikey](https://aistudio.google.com/apikey) (se ainda não tiver).
2. Faça deploy do projeto na [Vercel](https://vercel.com) (importe o repositório do GitHub — ela detecta o Vite automaticamente e trata `api/chat.ts` como função serverless).
3. No projeto da Vercel, vá em **Settings → Environment Variables** e adicione `GEMINI_API_KEY` com sua chave.
4. Redeploy. O chat passa a responder de verdade em `https://seu-projeto.vercel.app`.
