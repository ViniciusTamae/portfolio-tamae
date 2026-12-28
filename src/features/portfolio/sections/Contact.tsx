import gsap from "gsap";
import { useRef } from "react";
import { ExternalLink, ResumeLink } from "../../../components/ui/links";
import { profile } from "../../../data/profile";
import { useDesktop } from "../../../hooks/useMediaQuery";
import { useLanguage } from "../../../i18n/LanguageContext";
import { useLeticia } from "../../leticia/LeticiaContext";
import { PointFigure } from "../components/PointFigure";
import { useMotion } from "../hooks/useMotion";
import { initialsField } from "../points/figures";
import "./Contact.css";

export function Contact() {
  const { t } = useLanguage();
  const { openChat } = useLeticia();
  const desktop = useDesktop();
  const titleRef = useRef<HTMLHeadingElement>(null);

  // O título alarga com a rolagem.
  useMotion(() => {
    gsap.fromTo(
      titleRef.current,
      { fontStretch: "75%" },
      {
        fontStretch: "125%",
        ease: "none",
        scrollTrigger: { trigger: titleRef.current, start: "top 95%", end: "top 50%", scrub: 0.4 },
      },
    );
  }, []);

  return (
    <section id="contato" tabIndex={-1}>
      <div className="wrap contact">
        <div>
          <h2 ref={titleRef}>{t.contact.title}</h2>
          <p>{t.contact.text}</p>
          <div className="actions">
            <a className="btn btn-primary" href={"mailto:" + profile.email}>{t.contact.ctaEmail}</a>
            <button
              type="button"
              className="btn"
              aria-haspopup="dialog"
              onClick={(event) => openChat(event.currentTarget)}
            >
              {t.chat.ask}
            </button>
          </div>
          <div className="contact-links">
            <ExternalLink className="text-link" href={profile.linkedin}>LinkedIn</ExternalLink>
            <ResumeLink className="text-link" lang="pt">{t.contact.resume.pt}</ResumeLink>
            <ExternalLink className="text-link" href={profile.github}>GitHub</ExternalLink>
            <ResumeLink className="text-link" lang="en">{t.contact.resume.en}</ResumeLink>
            <ExternalLink className="text-link" href={profile.whatsapp}>WhatsApp</ExternalLink>
          </div>
        </div>
        <PointFigure
          className="initials"
          create={initialsField}
          start="top 88%"
          end={desktop ? "center 52%" : "center 62%"}
          scrub={0.5}
        />
      </div>
    </section>
  );
}
