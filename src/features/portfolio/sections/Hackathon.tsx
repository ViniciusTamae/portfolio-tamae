import gsap from "gsap";
import { useRef } from "react";
import photoAvaliacao from "../../../assets/hackathon-avaliacao.webp";
import photoEquipe from "../../../assets/hackathon-equipe.webp";
import { hackathon } from "../../../data/hackathon";
import { useLanguage } from "../../../i18n/LanguageContext";
import { SectionTitle } from "../components/SectionTitle";
import { useMotion } from "../hooks/useMotion";
import "./Hackathon.css";

export function Hackathon() {
  const { t } = useLanguage();
  const rootRef = useRef<HTMLDivElement>(null);

  useMotion(() => {
    rootRef.current!.querySelectorAll("img").forEach((photo) => {
      gsap.from(photo, {
        clipPath: "inset(0% 0% 100% 0%)",
        duration: 1.1,
        ease: "expo.inOut",
        scrollTrigger: { trigger: photo, start: "top 82%", once: true },
      });
    });
  }, []);

  return (
    <section id="hackathon" tabIndex={-1}>
      <div className="wrap hackathon" ref={rootRef}>
        <figure className="hackathon-lead-photo">
          <img src={photoAvaliacao} alt="" width="860" height="1290" loading="lazy" decoding="async" />
          <figcaption>{t.hackathon.photos.avaliacao}</figcaption>
        </figure>
        <div className="hackathon-text">
          <SectionTitle>{hackathon.eventName}</SectionTitle>
          <p className="hackathon-meta">
            {t.hackathon.edition}, {t.hackathon.role}. {hackathon.partner}
          </p>
          {t.hackathon.description.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          <figure className="hackathon-photo">
            <img src={photoEquipe} alt="" width="1141" height="760" loading="lazy" decoding="async" />
            <figcaption>{t.hackathon.photos.equipe}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
