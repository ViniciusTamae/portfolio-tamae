import { profile } from "../../../data/profile";
import { useLanguage } from "../../../i18n/LanguageContext";
import { LinkedinIcon, MailIcon, WhatsappIcon } from "../../../components/ui/icons";
import "./Contact.css";

export function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contato" className="section contact" tabIndex={-1}>
      <div className="contact-panel">
        <div>
          <h2 className="section-title">{t.contact.title}</h2>
          <p className="section-intro">{t.contact.text}</p>
          <a href={"mailto:" + profile.email} className="btn btn-primary contact-cta">
            {t.contact.ctaEmail}
          </a>
        </div>
        <div className="contact-links">
          <a href={"mailto:" + profile.email}>
            <MailIcon aria-hidden="true" /> <span>{profile.email}</span>
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            <LinkedinIcon aria-hidden="true" /> <span>{profile.linkedin}</span>
          </a>
          <a href={profile.whatsapp} target="_blank" rel="noreferrer">
            <WhatsappIcon aria-hidden="true" /> <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
