import type { CSSProperties } from "react";
import { ExternalLink } from "../../../components/ui/links";
import { profile } from "../../../data/profile";
import { featuredProjects, type ProjectId } from "../../../data/projects";
import type { Tone } from "../../../data/tones";
import { useLanguage } from "../../../i18n/LanguageContext";
import { CostFigure } from "../components/CostFigure";
import { CountFigure } from "../components/CountFigure";
import { MessageTrace } from "../components/MessageTrace";
import { Pipeline } from "../components/Pipeline";
import { SectionTitle } from "../components/SectionTitle";
import { TraceLog } from "../components/TraceLog";
import { SCREENS, screensField, TESTS, testsField } from "../points/figures";
import "./Projects.css";

function CaseHead({ name, company }: { name: string; company: string }) {
  return (
    <div className="case-head">
      <h3>{name}</h3>
      <p>{company}</p>
    </div>
  );
}

function CaseStory({ challenge, work, result }: { challenge: string; work: string; result: string }) {
  const { challenge: challengeLabel, work: workLabel, result: resultLabel } = useLanguage().t.projects.storyLabels;
  return (
    <dl className="case-story">
      <div>
        <dt>{challengeLabel}</dt>
        <dd>{challenge}</dd>
      </div>
      <div>
        <dt>{workLabel}</dt>
        <dd>{work}</dd>
      </div>
      <div className="is-result">
        <dt>{resultLabel}</dt>
        <dd>{result}</dd>
      </div>
    </dl>
  );
}

function CaseStack({ id }: { id: ProjectId }) {
  const labels: Partial<Record<string, string>> = useLanguage().t.projects.stackLabels;
  const stack = featuredProjects.find((project) => project.id === id)!.stack;
  return (
    <p className="case-stack">
      <b>Stack:</b> {stack.map((item) => labels[item] ?? item).join(", ")}
    </p>
  );
}

type MiniFlowProps = { title: string; steps: readonly string[]; tones: Tone[]; note?: string };

/** Passos em sequência; `note` detalha o passo do meio. */
function MiniFlow({ title, steps, tones, note }: MiniFlowProps) {
  return (
    <ol className="mini-flow" aria-label={title}>
      {steps.map((step, index) => (
        <li key={index} style={{ "--tone": `var(--${tones[index]})` } as CSSProperties}>
          <span>
            {step}
            {note && index === 1 && <small>{note}</small>}
          </span>
        </li>
      ))}
    </ol>
  );
}

export function Projects() {
  const { t } = useLanguage();
  const { featured, flow, diagrams, messageTrace } = t.projects;
  const whatsapp = featured["whatsapp-ai"];

  return (
    <section id="projetos" tabIndex={-1}>
      <div className="wrap">
        <SectionTitle>{t.projects.title}</SectionTitle>

        <article className="case" id="case-funcional">
          <CaseHead name={featured["legacy-flow-testing"].name} company="Funcional Health Tech" />
          <div className="flow-figures">
            <CountFigure count={SCREENS} label={flow.screens} caption={flow.eachScreen} create={screensField} />
            <CountFigure count={TESTS} label={flow.tests} caption={flow.eachTest} create={testsField} />
          </div>
          <CaseStory {...featured["legacy-flow-testing"]} />
          <CaseStack id="legacy-flow-testing" />
        </article>

        <article className="case">
          <CaseHead name={featured["projeto-maria"].name} company="Pedbot" />
          <p>{messageTrace.challenge}</p>
          <MessageTrace />
          <TraceLog />
          <CostFigure />
          <CaseStack id="projeto-maria" />
        </article>

        <article className="case">
          <CaseHead name={featured["incident-to-change"].name} company="Funcional Health Tech" />
          <Pipeline />
          <CaseStory {...featured["incident-to-change"]} />
          <CaseStack id="incident-to-change" />
        </article>

        <div className="case case-pair">
          <article>
            <CaseHead name={whatsapp.name} company="Pedbot" />
            <div className="case-numbers">
              {whatsapp.numbers.map((item) => (
                <p key={item.value}>
                  <b>{item.value}</b>
                  <span>{item.label}</span>
                </p>
              ))}
            </div>
            <p className="case-text">{whatsapp.description}</p>
            <MiniFlow
              title={diagrams["whatsapp-ai"].title}
              steps={diagrams["whatsapp-ai"].steps}
              tones={["tool", "model", "tool"]}
              note={diagrams["whatsapp-ai"].tools}
            />
            <CaseStack id="whatsapp-ai" />
          </article>
          <article>
            <CaseHead name={featured.evals.name} company="Pedbot" />
            <p className="case-text is-first">{featured.evals.description}</p>
            <MiniFlow title={diagrams.evals.title} steps={diagrams.evals.steps} tones={["tool", "model", "quality"]} />
            <p className="case-text is-conclusion">{featured.evals.conclusion}</p>
            <CaseStack id="evals" />
          </article>
        </div>

        <p className="github-link">
          <ExternalLink className="text-link" href={profile.github}>{t.projects.githubLink}</ExternalLink>
        </p>
      </div>
    </section>
  );
}
