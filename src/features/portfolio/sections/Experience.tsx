import { useRef } from "react";
import { profile } from "../../../data/profile";
import { useTimelineProgress } from "../hooks/useTimelineProgress";
import { useLanguage } from "../../../i18n/LanguageContext";
import "./Experience.css";

// Identificador visual estável para as entradas sem hash explícito.
function shortHash(id: string) {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash << 5) - hash + id.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash).toString(16).slice(0, 7).padStart(7, "0");
}

const orderedTimeline = [...profile.timeline].sort((a, b) => b.start - a.start);

export function Experience() {
  const { t } = useLanguage();
  const ref = useRef<HTMLOListElement>(null);
  useTimelineProgress(ref);

  return (
    <section id="experiencia" className="section" tabIndex={-1}>
      <h2 className="section-title">{t.experience.title}</h2>
      <ul className="timeline-legend" role="list" aria-label={t.experience.legendLabel}>
        <li data-type="experiencia"><span className="timeline-kind-mark" aria-hidden="true" />{t.experience.badgeExperiencia}</li>
        <li data-type="formacao"><span className="timeline-kind-mark" aria-hidden="true" />{t.experience.badgeFormacao}</li>
      </ul>
      <ol className="timeline" ref={ref} role="list">
        {orderedTimeline.map((item) => {
          const copy = t.experience.items[item.id as keyof typeof t.experience.items];

          return (
            <li key={item.id} className="timeline-item" data-type={item.type}>
              <div className="timeline-meta">
                <span className="timeline-period">{copy.period}</span>
                <code className="timeline-hash">{item.hash ?? shortHash(item.id)}</code>
              </div>
              <div className="timeline-content">
                <p className="timeline-badge">
                  <span className="timeline-kind-mark" aria-hidden="true" />
                  {item.type === "experiencia" ? t.experience.badgeExperiencia : t.experience.badgeFormacao}
                </p>
                <h3>{copy.title}</h3>
                <p className="timeline-place">{item.place}</p>
                <p className="timeline-description">{copy.description}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
