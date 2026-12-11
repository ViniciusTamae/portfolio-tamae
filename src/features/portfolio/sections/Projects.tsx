import { type AnimationEvent, type TouchEvent, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { profile } from "../../../data/profile";
import { featuredProjects, type FeaturedProject } from "../../../data/projects";
import { useInView } from "../hooks/useInView";
import { useLanguage } from "../../../i18n/LanguageContext";
import { AgentTrace } from "../components/AgentTrace";
import { CountUp } from "../components/CountUp";
import { TransportAfterFlow, TransportCompare } from "../components/TransportCompare";
import { ExternalLinkIcon, GithubIcon } from "../../../components/ui/icons";
import "./Projects.css";

const leadCaseIds = ["legacy-flow-testing", "projeto-maria"];
const leadCases = featuredProjects.filter((project) => leadCaseIds.includes(project.id));
const otherCases = featuredProjects.filter((project) => !leadCaseIds.includes(project.id));

function CaseEvidence({ kind, context }: { kind: "flow" | "cost"; context?: string }) {
  const { lang, t } = useLanguage();
  const [ref, inView] = useInView<HTMLElement>();
  const { flow, cost } = t.projects;
  const integer = (value: number) => String(Math.round(value));
  const money = (value: number) => {
    const amount = value.toFixed(2);
    return "R$ " + (lang === "pt" ? amount.replace(".", ",") : amount);
  };

  return (
    <figure ref={ref} className="case-evidence" data-kind={kind} data-in-view={inView}>
      <figcaption>
        {kind === "flow" ? flow.title : cost.title}
        {context && <span className="case-evidence-context">{context}</span>}
      </figcaption>
      {kind === "flow" ? (
        <ol className="case-flow" role="list">
          <li className="case-flow-metric"><strong><CountUp from={0} to={321} finalText="321" format={integer} start={inView} /></strong>{" "}<span>{flow.screens}</span></li>
          <li className="case-flow-metric"><strong><CountUp from={0} to={116} finalText="116" format={integer} start={inView} /></strong>{" "}<span>{flow.tests}</span></li>
          <li className="case-flow-compare"><strong>PHP</strong>{" "}<span>{flow.comparison}</span></li>
        </ol>
      ) : (
        <dl className="case-cost">
          <div className="case-cost-before">
            <dt>{cost.before}</dt>
            <dd>{cost.beforeValue}</dd>
          </div>
          <div className="case-cost-after">
            <dt>{cost.after}</dt>
            <dd><CountUp from={0.68} to={0.17} finalText={cost.afterValue} format={money} start={inView} /></dd>
          </div>
        </dl>
      )}
    </figure>
  );
}

// Capa da frente do MarIA: prévia parada do fluxo "Depois", com etiquetas
// recortadas nos cantos (a cor do card "morde" a capa). Tudo visível sem hover.
function CaseCover() {
  const { t } = useLanguage();

  return (
    <figure className="case-cover">
      <span className="case-cover-pin">{t.projects.transport.note}</span>
      <TransportAfterFlow />
      <figcaption className="case-cover-label">{t.projects.cost.after}</figcaption>
    </figure>
  );
}

type DiagramId = "whatsapp-ai" | "evals";

const diagramGlyphs: Record<DiagramId, string[]> = {
  "whatsapp-ai": ["M5 6.5h14v9H10l-4 3v-3H5z", "M12 4.5a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM6.5 19.5c.6-3.3 2.6-5 5.5-5s4.9 1.7 5.5 5", "M19 6.5H5v9h9l4 3v-3h1zM9 11h6"],
  evals: ["M4 5.5h11v7H8.5L5.5 15v-2.5H4zM15 9.5h5v6h-1v2l-2.6-2H11v-1.5", "M7 5.5v13l11-6.5z", "M5 6.5c0-1.4 3.1-2.5 7-2.5s7 1.1 7 2.5v11c0 1.4-3.1 2.5-7 2.5s-7-1.1-7-2.5zM5 6.5c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5M9 13.5l2 2 4-4"],
};

function CaseDiagram({ id }: { id: DiagramId }) {
  const { t } = useLanguage();
  const [ref, inView] = useInView<HTMLElement>();
  const copy = t.projects.diagrams[id];

  return (
    <figure ref={ref} className="case-diagram" data-kind={id} data-in-view={inView}>
      <figcaption>{copy.title}</figcaption>
      <ol className="diagram-steps" role="list">
        {copy.steps.map((step, index) => (
          <li key={step} className="diagram-step">
            <svg className="diagram-glyph" viewBox="0 0 24 24" aria-hidden="true">
              <path d={diagramGlyphs[id][index]} />
            </svg>
            <span>{step}</span>
            {"tools" in copy && index === 1 && (
              <span className="diagram-tools"><span aria-hidden="true">⇄ </span>{copy.tools}</span>
            )}
          </li>
        ))}
      </ol>
    </figure>
  );
}

type Side = "front" | "back";
type FlipPhase = "idle" | "out" | "in";

const flipFallbackMs = 600;

// Deslizar para o lado no toque também vira o card (o botão continua valendo).
// Só conta um gesto claramente horizontal e rápido, para não disputar com a rolagem.
const swipeMinPx = 56;
const swipeMaxMs = 700;
// Folga entre o cabeçalho fixo e o início da face trazida para a vista.
const revealGapPx = 12;

// Posição na página sem as transformações da virada (offsetTop ignora o rotate).
function layoutTop(element: HTMLElement) {
  let top = 0;
  for (let node: HTMLElement | null = element; node; node = node.offsetParent as HTMLElement | null) top += node.offsetTop;
  return top;
}

// Virada do card MarIA: metade sai (0 → 90°), troca a face visível, metade entra.
// Só uma face fica visível e acessível por vez; com movimento reduzido a troca é imediata.
function useCardFlip() {
  const cardRef = useRef<HTMLElement>(null);
  const backRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [side, setSide] = useState<Side>("front");
  const [phase, setPhase] = useState<FlipPhase>("idle");
  const sideRef = useRef<Side>("front");
  const phaseRef = useRef<FlipPhase>("idle");
  const targetRef = useRef<Side>("back");
  const moveFocus = useRef(false);
  const timer = useRef<number | undefined>(undefined);
  const byGesture = useRef(false);
  const revealFace = useRef(false);

  const showSide = (next: Side) => {
    sideRef.current = next;
    moveFocus.current = true;
    revealFace.current = byGesture.current;
    byGesture.current = false;
    setSide(next);
  };

  const changePhase = (next: FlipPhase) => {
    phaseRef.current = next;
    setPhase(next);
    window.clearTimeout(timer.current);
    // Conclui a etapa mesmo se o animationend não chegar (aba oculta, animação cancelada).
    if (next !== "idle") timer.current = window.setTimeout(advance, flipFallbackMs);
  };

  const advance = () => {
    if (phaseRef.current === "out") {
      showSide(targetRef.current);
      changePhase("in");
    } else if (phaseRef.current === "in") {
      changePhase("idle");
    }
  };

  const flipTo = (target: Side, gesture = false) => {
    if (phaseRef.current !== "idle" || sideRef.current === target) return;
    byGesture.current = gesture;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      showSide(target);
      return;
    }
    targetRef.current = target;
    changePhase("out");
  };

  const onAnimationEnd = (event: AnimationEvent<HTMLElement>) => {
    if (event.target !== event.currentTarget || !event.animationName.startsWith("card-flip")) return;
    advance();
  };

  // Ouvintes de toque passivos: a rolagem vertical segue normal e o gesto é lido no fim.
  const swipe = useRef<{ x: number; y: number; at: number } | null>(null);

  const onTouchStart = (event: TouchEvent<HTMLElement>) => {
    const touch = event.touches[0];
    swipe.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY, at: event.timeStamp } : null;
  };

  const onTouchEnd = (event: TouchEvent<HTMLElement>) => {
    const start = swipe.current;
    swipe.current = null;
    const touch = event.changedTouches[0];
    if (!start || !touch || event.timeStamp - start.at > swipeMaxMs) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < swipeMinPx || Math.abs(dx) < Math.abs(dy) * 2) return;
    flipTo(sideRef.current === "front" ? "back" : "front", true);
  };

  const onTouchCancel = () => {
    swipe.current = null;
  };

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // Foco: no verso ao abrir; de volta no botão que abriu ao voltar para a frente.
  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    (side === "back" ? backRef.current : triggerRef.current)?.focus({ preventScroll: true });
  }, [side]);

  // O verso cobre o card; se o conteúdo dele for mais alto que a frente,
  // o card cresce só enquanto o verso estiver à mostra.
  useLayoutEffect(() => {
    const card = cardRef.current;
    const back = backRef.current;
    const content = back?.firstElementChild;
    if (side !== "back" || !card || !back || !(content instanceof HTMLElement)) return;
    const fit = () => {
      const styles = getComputedStyle(back);
      const border = card.offsetHeight - card.clientHeight;
      const needed = content.offsetHeight + parseFloat(styles.paddingTop) + parseFloat(styles.paddingBottom) + border;
      card.style.minHeight = `${Math.ceil(needed)}px`;
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(content);
    return () => {
      observer.disconnect();
      card.style.minHeight = "";
    };
  }, [side]);

  // Virada por gesto: se o cabeçalho da nova face (título e botão) ficou fora da
  // área visível ou sob o cabeçalho fixo, traz o início da face para a vista.
  // Se ele já está visível, a posição fica como estava. Clique e teclado não rolam.
  useLayoutEffect(() => {
    if (!revealFace.current) return;
    revealFace.current = false;
    const card = cardRef.current;
    const head = side === "back" ? backRef.current?.querySelector<HTMLElement>(".case-head") : triggerRef.current?.closest<HTMLElement>(".case-head");
    if (!card || !head) return;
    const headerBottom = document.querySelector<HTMLElement>(".site-header")?.offsetHeight ?? 0;
    const headTop = layoutTop(head) - window.scrollY;
    const headBottom = headTop + head.offsetHeight;
    if (headTop >= headerBottom && headBottom <= window.innerHeight) return;
    window.scrollTo({ top: layoutTop(card) - headerBottom - revealGapPx, behavior: "instant" as ScrollBehavior });
  }, [side]);

  const flipState = phase === "idle" ? undefined : `${phase}-${targetRef.current}`;
  return { cardRef, backRef, triggerRef, side, flipState, flipTo, onAnimationEnd, onTouchStart, onTouchEnd, onTouchCancel };
}

function ProjectCase({ project }: { project: FeaturedProject }) {
  const { t } = useLanguage();
  const copy = t.projects.featured[project.id as keyof typeof t.projects.featured];
  const stackLabels: Partial<Record<string, string>> = t.projects.stackLabels;
  const isMaria = project.id === "projeto-maria";
  const isFlow = project.id === "legacy-flow-testing";
  const Heading = isFlow || isMaria ? "h3" : "h4";
  const hasDiagram = project.id === "whatsapp-ai" || project.id === "evals";
  const flip = useCardFlip();
  const backTitleId = useId();
  const transport = t.projects.transport;
  // Funcional: a mesma descrição dividida em contexto, texto e resultado.
  const cardCopy = "card" in copy ? copy.card : undefined;

  return (
    <article
      ref={isMaria ? flip.cardRef : undefined}
      className={isMaria ? "featured-card case-flip" : "featured-card"}
      id={isFlow ? "case-funcional" : undefined}
      tabIndex={isFlow ? -1 : undefined}
      data-side={isMaria ? flip.side : undefined}
      data-flip={isMaria ? flip.flipState : undefined}
      onAnimationEnd={isMaria ? flip.onAnimationEnd : undefined}
      onTouchStart={isMaria ? flip.onTouchStart : undefined}
      onTouchEnd={isMaria ? flip.onTouchEnd : undefined}
      onTouchCancel={isMaria ? flip.onTouchCancel : undefined}
    >
      {isMaria ? (
        // Título e botão da virada ficam juntos no topo, na mesma posição do
        // cabeçalho do verso: virar pelo botão deixa "Voltar" onde ele estava.
        <div className="case-head">
          <Heading>{copy.name}</Heading>
          <button ref={flip.triggerRef} type="button" className="case-flip-btn case-flip-corner" onClick={() => flip.flipTo("back")}>
            <span aria-hidden="true">↻</span>
            {transport.flipOpen}
          </button>
        </div>
      ) : (
        <Heading>{copy.name}</Heading>
      )}
      {isMaria && <CaseCover />}
      {isFlow && <CaseEvidence kind="flow" context={cardCopy?.context} />}
      {isMaria && <CaseEvidence kind="cost" />}
      {hasDiagram && <CaseDiagram id={project.id as DiagramId} />}
      <div className="case-body">
        <p className="case-description">{cardCopy ? cardCopy.lead : copy.description}</p>
        {cardCopy && (
          <p className="case-result">
            <strong>{cardCopy.resultLabel}</strong>{" "}
            {cardCopy.result}
          </p>
        )}
        <ul className="featured-stack" role="list">
          {project.stack.map((tech) => (
            <li key={tech} className="tag">{stackLabels[tech] ?? tech}</li>
          ))}
        </ul>
      </div>
      {isMaria && <AgentTrace />}
      {isMaria && (
        <div ref={flip.backRef} className="case-back" role="group" aria-labelledby={backTitleId} tabIndex={-1}>
          <div className="case-back-content">
            <div className="case-head">
              <p id={backTitleId} className="case-back-title">{copy.name}</p>
              <button type="button" className="case-flip-btn case-flip-corner" onClick={() => flip.flipTo("front")}>
                <span aria-hidden="true">←</span>
                {transport.flipBack}
              </button>
            </div>
            <TransportCompare />
          </div>
        </div>
      )}
    </article>
  );
}

export function Projects() {
  const { t } = useLanguage();

  return (
    <section id="projetos" className="section projects" tabIndex={-1}>
      <h2 className="section-title">{t.projects.title}</h2>
      <div className="featured-grid lead-cases">
        {leadCases.map((project) => <ProjectCase key={project.id} project={project} />)}
      </div>

      <h3 className="projects-subtitle">{t.projects.otherCases}</h3>
      <div className="featured-grid other-cases">
        {otherCases.map((project) => <ProjectCase key={project.id} project={project} />)}
      </div>

      <a href={profile.github} target="_blank" rel="noreferrer" className="projects-github">
        <GithubIcon aria-hidden="true" />
        {t.projects.githubLink}
        <ExternalLinkIcon aria-hidden="true" />
      </a>
    </section>
  );
}
