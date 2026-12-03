import operatorPhoto from "../../../assets/operator.png";
import { profile } from "../../../data/profile";
import { useLanguage } from "../../../i18n/LanguageContext";
import { DownloadIcon } from "../../../components/ui/icons";
import { PortraitFrame } from "../components/PortraitFrame";
import "./Hero.css";

export function Hero() {
  const { lang, t } = useLanguage();
  const resume = profile.resumeFiles[lang];
  const resumeUrl = import.meta.env.BASE_URL + resume.path.slice(1);

  return (
    <section id="topo" className="section hero" tabIndex={-1}>
      <div className="hero-copy">
        <p className="hero-role">{t.hero.role}</p>
        <h1>{profile.name}</h1>
        <p className="hero-summary">{t.hero.summary}</p>
        <p className="hero-tagline">{t.hero.tagline}</p>

        <div className="hero-actions">
          <a href="#projetos" className="btn btn-primary">
            {t.hero.ctaProjects} <span aria-hidden="true">↘</span>
          </a>
          <a href={resumeUrl} className="btn btn-secondary" download={resume.downloadName} hrefLang={lang === "pt" ? "pt-BR" : "en"} type="application/pdf">
            <DownloadIcon aria-hidden="true" /> {t.hero.ctaResume}
          </a>
          <a href="#contato" className="inline-link">{t.hero.ctaContact}</a>
        </div>
        <a href="#case-funcional" className="hero-proof">
          <strong>321 {t.projects.flow.screens}</strong>
          <span>Funcional Health Tech <span aria-hidden="true">↗</span></span>
        </a>
      </div>

      <figure className="hero-portrait">
        <PortraitFrame />
        <img src={operatorPhoto} alt={profile.name} width="575" height="434" />
      </figure>
    </section>
  );
}
