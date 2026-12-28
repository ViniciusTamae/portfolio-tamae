# Portfólio · Vinicius Tamae

Portfólio bilíngue de Vinicius Tamae, AI Engineer. Reúne cases de sistemas de IA em produção, trajetória profissional e currículos em português e inglês.

[Visitar o portfólio na Vercel](https://vinicius-tamae.vercel.app/) · [Versão no GitHub Pages](https://viniciustamae.github.io/portfolio-tamae/) · [Currículo PT](public/curriculo-vinicius-tamae.pdf) · [Résumé EN](public/curriculo-vinicius-tamae-en.pdf)

![Página inicial do portfólio em tema escuro, com o nome, o retrato cercado por uma nuvem de pontos e os principais resultados](docs/imagens/portfolio-desktop.webp)

## O que tem no site

- **Cases de engenharia.** O MarIA mostra o caminho de uma mensagem em HTTP síncrono, fila com RabbitMQ e agente com LangGraph, e a queda do custo por atendimento. O case da Funcional desenha as 321 telas mapeadas e os 116 testes de ponta a ponta, um ponto para cada.
- **Abertura em pontos.** As partículas montam o retrato e viram uma nuvem com os assuntos do site. O movimento tem botão de pausa.
- **Interface em PT e EN.** As trocas de idioma e de tema se abrem em círculo a partir do botão. O site abre no tema escuro, tem versão clara e respeita a preferência por movimento reduzido.
- **Pensado para o celular.** O menu abre como uma folha que sobe da borda de baixo, e o botão da LeticIA só aparece depois que a caixa de perguntas da abertura sai do canto da tela.
- **LeticIA.** Assistente do portfólio que usa Google Gemini para responder perguntas sobre a trajetória e os projetos apresentados no site. A caixa de perguntas da abertura e o chat no canto da tela usam a mesma conversa.

### No celular

| Abertura em tema escuro | Case MarIA em tema claro | Menu em folha |
| --- | --- | --- |
| <a href="docs/imagens/portfolio-mobile.webp"><img src="docs/imagens/portfolio-mobile.webp" width="240" alt="Abertura do portfólio no celular em tema escuro, com o retrato cercado por pontos e o nome logo abaixo"></a> | <a href="docs/imagens/portfolio-mobile-case.webp"><img src="docs/imagens/portfolio-mobile-case.webp" width="240" alt="Case MarIA no celular em tema claro, com o custo por atendimento caindo de R$ 0,68 para R$ 0,17"></a> | <a href="docs/imagens/portfolio-mobile-menu.webp"><img src="docs/imagens/portfolio-mobile-menu.webp" width="240" alt="Menu do celular aberto como folha na parte de baixo da tela, em tema escuro, com as seções do site"></a> |

### Troca de idioma

<a href="docs/imagens/troca-de-idioma.webp"><img src="docs/imagens/troca-de-idioma.webp" width="720" alt="Círculo separando os textos em português e inglês durante a troca de idioma"></a>

O site usa **React**, **TypeScript**, **Vite**, **CSS** e **GSAP**, com os pontos desenhados em canvas. A LeticIA chama a função `/api/chat` no servidor.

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
    portfolio/             Seções, componentes, animações e desenho dos pontos
    leticia/               Conversa, caixa de perguntas, chat e chamada ao servidor
  components/              Cabeçalho, rodapé, ícones e links compartilhados
  hooks/                   Tema, seção ativa e transições circulares
  data/                    Perfil, projetos, resultados, assuntos e hackathon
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
