# Portfólio · Vinicius Tamae

Portfólio bilíngue de Vinicius Tamae, AI Engineer. Reúne cases de sistemas de IA em produção, trajetória profissional e currículos em português e inglês.

[Visitar o portfólio na Vercel](https://vinicius-tamae.vercel.app/) · [Versão no GitHub Pages](https://viniciustamae.github.io/portfolio-tamae/) · [Currículo PT](public/curriculo-vinicius-tamae.pdf) · [Résumé EN](public/curriculo-vinicius-tamae-en.pdf)

![Página inicial do portfólio em tema claro, com apresentação, retrato e acesso aos cases](docs/imagens/portfolio-desktop.webp)

## O que tem no site

- **Cases de engenharia.** O MarIA tem um card que vira para comparar HTTP síncrono com mensageria assíncrona via RabbitMQ; no celular, basta deslizar o card para o lado. O case da Funcional mostra os resultados do mapeamento de 321 telas e da criação de 116 testes de ponta a ponta.
- **Interface em PT e EN.** A troca de idioma revela a tradução em uma animação circular. O site tem temas claro e escuro e respeita a preferência por movimento reduzido.
- **Pensado para o celular.** No celular, a abertura fica compacta, com nome e retrato lado a lado e ações ao alcance do polegar. O menu abre como uma folha que sobe da borda de baixo, e a LeticIA fica no cabeçalho, sem cobrir o conteúdo.
- **LeticIA.** Assistente do portfólio que usa Google Gemini para responder perguntas sobre a trajetória e os projetos apresentados no site.

### No celular

| Abertura em tema escuro | Case MarIA em tema claro | Menu em folha |
| --- | --- | --- |
| <a href="docs/imagens/portfolio-mobile.webp"><img src="docs/imagens/portfolio-mobile.webp" width="240" alt="Abertura do portfólio no celular em tema escuro, com nome e retrato lado a lado e o botão Ver cases em destaque"></a> | <a href="docs/imagens/portfolio-mobile-case.webp"><img src="docs/imagens/portfolio-mobile-case.webp" width="240" alt="Card do MarIA no celular em tema claro, com o custo por atendimento caindo de R$ 0,68 para R$ 0,17"></a> | <a href="docs/imagens/portfolio-mobile-menu.webp"><img src="docs/imagens/portfolio-mobile-menu.webp" width="240" alt="Menu do celular aberto como folha na parte de baixo da tela, em tema escuro, com as seções do site"></a> |

### Troca de idioma

<a href="docs/imagens/troca-de-idioma.webp"><img src="docs/imagens/troca-de-idioma.webp" width="720" alt="Arco luminoso separando os textos em português e inglês durante a troca de idioma"></a>

O site usa **React**, **TypeScript**, **Vite** e **CSS**. A LeticIA chama a função `/api/chat` no servidor.

## Rodar localmente

Requer Node.js **20.14 ou superior** e npm.

```bash
git clone https://github.com/ViniciusTamae/portfolio-tamae.git
cd portfolio-tamae
npm ci
npm run dev -- --port 8080
```

Abra `http://localhost:8080`. O servidor de desenvolvimento também atende a rota `/api/chat` nesse endereço.

### Configurar a LeticIA

```bash
cp .env.example .env.local
```

Preencha `GEMINI_API_KEY` em `.env.local` e reinicie o servidor. A chave pode ser criada no [Google AI Studio](https://aistudio.google.com/apikey). Quando a API está indisponível, o chat exibe uma resposta de reserva.

### Conferir o build

```bash
npm run build
npm run preview
```

O build sai em `dist/`. A prévia estática roda em `http://localhost:4173`.

## Estrutura do projeto

```text
api/chat.ts                Função da LeticIA na Vercel
docs/imagens/              Capturas deste README
public/                    Currículos PDF, fontes e outros arquivos públicos
src/
  main.tsx                 Entrada do Vite
  app/                     Composição da página
  features/
    portfolio/             Seções, componentes e lógica das interações
    leticia/               Interface do chat e chamada ao servidor
  components/              Cabeçalho, rodapé e ícones compartilhados
  hooks/                   Tema, seção ativa e transições circulares
  data/                    Perfil, projetos e hackathon
  i18n/                    Traduções e estado de idioma
  assets/                  Imagens importadas pelo código
  styles/                  Tipografia, cores e estilos globais
```

- Perfil, links e currículos em [src/data/profile.ts](src/data/profile.ts).
- Lista de cases em [src/data/projects.ts](src/data/projects.ts).
- Conteúdo do hackathon em [src/data/hackathon.ts](src/data/hackathon.ts).
- Textos em português e inglês, incluindo as descrições dos cases, em [src/i18n/translations.ts](src/i18n/translations.ts).

## Publicação

- **Vercel.** A integração com a branch `main` publica o site e a função `/api/chat`. Para habilitar o Gemini em um novo projeto na Vercel, configure `GEMINI_API_KEY` nas variáveis de ambiente do projeto.
- **GitHub Pages.** O [workflow de publicação](.github/workflows/deploy.yml) gera a versão estática a cada push na `main`, com `BASE_PATH` apontando para o caminho do repositório. Nessa versão, a LeticIA usa as respostas de reserva do widget.

## Docker

Para conferir o build estático com Nginx em `http://localhost:8080`, execute este serviço.

```bash
docker compose up --build web
```

Para desenvolver dentro do contêiner com recarga automática em `http://localhost:5173`, use o perfil de desenvolvimento.

```bash
docker compose --profile dev up --build dev
```
