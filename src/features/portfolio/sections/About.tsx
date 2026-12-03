import { useLanguage } from "../../../i18n/LanguageContext";
import "./About.css";

export function About() {
  const { t } = useLanguage();

  return (
    <section id="sobre" className="section about" tabIndex={-1}>
      <div className="about-aside">
        <h2 className="section-title">{t.about.title}</h2>
        <dl className="about-highlights" aria-label={t.about.highlightsLabel}>
          {t.about.highlights.map((item) => (
            <div key={item.value}>
              <dt>{item.value}</dt>
              <dd>{item.label}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="about-text">
        {t.about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
    </section>
  );
}
