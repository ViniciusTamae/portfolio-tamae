import { profile } from "../../data/profile";
import { featuredProjects, type FeaturedProject } from "../../data/projects";
import { useInView } from "../../hooks/useInView";
import { useLanguage } from "../../i18n/LanguageContext";
import { AgentTrace } from "../ui/AgentTrace";
import { ExternalLinkIcon, GithubIcon } from "../ui/icons";
import "./Projects.css";

const leadCaseIds = ["legacy-flow-testing", "projeto-maria"];
const leadCases = featuredProjects.filter((project) => leadCaseIds.includes(project.id));
const otherCases = featuredProjects.filter((project) => !leadCaseIds.includes(project.id));

function CaseEvidence({ kind }: { kind: "flow" | "cost" }) {
  const { t } = useLanguage();
  const [ref, inView] = useInView<HTMLElement>();
  const { flow, cost } = t.projects;

  return (
    <figure ref={ref} className="case-evidence" data-in-view={inView}>
      <figcaption>{kind === "flow" ? flow.title : cost.title}</figcaption>
      {kind === "flow" ? (
        <ol className="case-flow" role="list">
          <li><strong>321</strong>{" "}<span>{flow.screens}</span></li>
          <li><strong>116</strong>{" "}<span>{flow.tests}</span></li>
          <li><strong>PHP</strong>{" "}<span>{flow.comparison}</span></li>
        </ol>
      ) : (
        <dl className="case-cost">
          <div className="case-cost-before">
            <dt>{cost.before}</dt>
            <dd>{cost.beforeValue}</dd>
          </div>
          <div className="case-cost-after">
            <dt>{cost.after}</dt>
            <dd>{cost.afterValue}</dd>
          </div>
        </dl>
      )}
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

function ProjectCase({ project }: { project: FeaturedProject }) {
  const { t } = useLanguage();
  const copy = t.projects.featured[project.id as keyof typeof t.projects.featured];
  const stackLabels: Partial<Record<string, string>> = t.projects.stackLabels;
  const isMaria = project.id === "projeto-maria";
  const isFlow = project.id === "legacy-flow-testing";
  const Heading = isFlow || isMaria ? "h3" : "h4";
  const hasDiagram = project.id === "whatsapp-ai" || project.id === "evals";

  return (
    <article className="featured-card" id={isFlow ? "case-funcional" : undefined} tabIndex={isFlow ? -1 : undefined}>
      <Heading>{copy.name}</Heading>
      {isFlow && <CaseEvidence kind="flow" />}
      {isMaria && <CaseEvidence kind="cost" />}
      {hasDiagram && <CaseDiagram id={project.id as DiagramId} />}
      <div className="case-body">
        <p className="case-description">{copy.description}</p>
        <ul className="featured-stack" role="list">
          {project.stack.map((tech) => (
            <li key={tech} className="tag">{stackLabels[tech] ?? tech}</li>
          ))}
        </ul>
      </div>
      {isMaria && <AgentTrace />}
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
