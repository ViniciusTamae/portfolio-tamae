import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { useRef } from "react";
import { useDesktop } from "../../../hooks/useMediaQuery";
import { useLanguage } from "../../../i18n/LanguageContext";
import { SectionTitle } from "../components/SectionTitle";
import { useMotion } from "../hooks/useMotion";
import "./About.css";

export function About() {
  const { lang, t } = useLanguage();
  const desktop = useDesktop();
  const leadRef = useRef<HTMLParagraphElement>(null);

  // A frase de abertura acende palavra por palavra com a rolagem.
  useMotion(() => {
    const { words } = new SplitText(leadRef.current!, { type: "words", aria: "none" });
    gsap.from(words, {
      // Abaixo disto, o contraste das palavras apagadas fica menor que 4,5 no tema claro.
      opacity: 0.6,
      stagger: 0.1,
      duration: 0.3,
      ease: "none",
      scrollTrigger: { trigger: leadRef.current, start: "top 82%", end: "bottom 52%", scrub: 0.4 },
    });
  }, [lang, desktop]);

  return (
    <section id="sobre" tabIndex={-1}>
      <div className="wrap">
        <SectionTitle>{t.about.title}</SectionTitle>
        <div className="about-intro">
          {/* O SplitText mexe nos nós de texto: a chave recria o parágrafo a cada idioma. */}
          <p className="about-lead" key={lang} ref={leadRef}>{t.about.lead}</p>
          <dl className="facts">
            {t.about.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="about-topics">
          {t.about.topics.map((topic, index) =>
            desktop ? (
              <div key={index}>
                <h3>{topic.title}</h3>
                <p>{topic.text}</p>
              </div>
            ) : (
              <details key={index} open={index === 0}>
                <summary>{topic.title}</summary>
                <p>{topic.text}</p>
              </details>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
