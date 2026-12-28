import { useRef } from "react";
import { ResumeLink } from "../../../components/ui/links";
import { profile } from "../../../data/profile";
import { useLanguage } from "../../../i18n/LanguageContext";
import { AskBox } from "../../leticia/AskBox";
import { Results } from "../components/Results";
import { TopicCloud } from "../components/TopicCloud";
import { useHeroIntro } from "../hooks/useHeroIntro";
import type { TopicCloudField } from "../points/TopicCloudField";
import "./Hero.css";

export function Hero() {
  const { lang, t } = useLanguage();
  const heroRef = useRef<HTMLElement>(null);
  const cloudRef = useRef<TopicCloudField | null>(null);
  useHeroIntro(heroRef, cloudRef);

  return (
    <section id="topo" className="hero" tabIndex={-1} ref={heroRef}>
      <div className="wrap">
        <div className="hero-text">
          <p className="hero-role">
            {t.hero.role}
            <span>{t.hero.place}</span>
          </p>
          <h1 aria-label={profile.name}>
            {profile.name.split(" ").map((part) => (
              <span key={part} aria-hidden="true">{part}</span>
            ))}
          </h1>
          <p className="hero-summary">{t.hero.summary}</p>
          <div className="actions">
            <a className="btn btn-primary" href="#projetos">{t.hero.ctaProjects}</a>
            <ResumeLink className="btn" lang={lang}>{t.hero.ctaResume}</ResumeLink>
            <a className="btn" href="#contato">{t.hero.ctaContact}</a>
          </div>
          <AskBox />
        </div>
        <TopicCloud fieldRef={cloudRef} />
      </div>
      <Results />
    </section>
  );
}
