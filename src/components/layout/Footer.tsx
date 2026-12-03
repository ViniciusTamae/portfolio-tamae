import { profile } from "../../data/profile";
import { useLanguage } from "../../i18n/LanguageContext";
import { GithubIcon, LinkedinIcon, MailIcon, WhatsappIcon } from "../ui/icons";
import "./Footer.css";

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <p>© {year} {profile.name}</p>
        <div className="social-icons">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label={t.common.github}><GithubIcon aria-hidden="true" /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label={t.common.linkedin}><LinkedinIcon aria-hidden="true" /></a>
          <a href={profile.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp"><WhatsappIcon aria-hidden="true" /></a>
          <a href={"mailto:" + profile.email} aria-label={t.common.email}><MailIcon aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}
