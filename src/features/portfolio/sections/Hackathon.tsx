import photoAvaliacao from "../../../assets/hackathon-avaliacao.jpg";
import photoEquipe from "../../../assets/hackathon-equipe.jpg";
import { hackathon } from "../../../data/hackathon";
import { useLanguage } from "../../../i18n/LanguageContext";
import "./Hackathon.css";

export function Hackathon() {
  const { t } = useLanguage();
  const photos = [
    { src: photoAvaliacao, caption: t.hackathon.photos.avaliacao, position: "50% 15%" },
    { src: photoEquipe, caption: t.hackathon.photos.equipe, position: "center" },
  ];

  return (
    <section id="hackathon" className="section" tabIndex={-1}>
      <h2 className="section-title">{hackathon.eventName}</h2>
      <div className="hackathon-layout">
        <div className="hackathon-copy">
          <p className="hackathon-meta">{t.hackathon.edition} · {t.hackathon.role} · {hackathon.partner}</p>
          {t.hackathon.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <div className="hackathon-gallery">
          {photos.map((photo) => (
            <figure key={photo.src}>
              <img
                src={photo.src}
                alt=""
                style={{ objectPosition: photo.position }}
                loading="lazy"
                decoding="async"
              />
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
