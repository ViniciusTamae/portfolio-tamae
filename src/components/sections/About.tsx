import { useLanguage } from "../../i18n/LanguageContext";
import "./About.css";

export function About() {
  const { t } = useLanguage();

  return (
    <section id="sobre" className="section about" tabIndex={-1}>
      <h2 className="section-title">{t.about.title}</h2>
      <div className="about-text">
        {t.about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
    </section>
  );
}
