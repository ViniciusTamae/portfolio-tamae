import gsap from "gsap";
import { useRef, type CSSProperties } from "react";
import { profile, type TimelineItem } from "../../../data/profile";
import { useLanguage } from "../../../i18n/LanguageContext";
import { SectionTitle } from "../components/SectionTitle";
import { useMotion } from "../hooks/useMotion";
import "./Experience.css";

const YEARS = [2023, 2024, 2025, 2026, 2027];

/** Mais recente primeiro; no empate, trabalho antes de formação. */
const timeline = [...profile.timeline].sort(
  (a, b) => b.start - a.start || Number(a.type === "formacao") - Number(b.type === "formacao"),
);

function laneClass(item: TimelineItem) {
  if (item.type === "formacao") return "timeline-lane is-education";
  return "current" in item ? "timeline-lane is-current" : "timeline-lane";
}

export function Experience() {
  const { t } = useLanguage();
  const listRef = useRef<HTMLOListElement>(null);

  useMotion(() => {
    listRef.current!.querySelectorAll(".timeline-lane i").forEach((bar) => {
      gsap.from(bar, {
        scaleX: 0,
        duration: 1,
        ease: "expo.out",
        scrollTrigger: { trigger: bar, start: "top 88%", once: true },
      });
    });
  }, []);

  return (
    <section id="experiencia" tabIndex={-1}>
      <div className="wrap">
        <SectionTitle>{t.experience.title}</SectionTitle>
        <div className="timeline">
          <div className="timeline-axis">
            <ol aria-hidden="true">
              {YEARS.map((year) => <li key={year}>{year}</li>)}
            </ol>
            <p className="timeline-legend">
              <span>{t.experience.badgeExperiencia}</span>
              <span className="is-education">{t.experience.badgeFormacao}</span>
            </p>
          </div>
          <ol ref={listRef}>
            {timeline.map((item) => {
              const copy = t.experience.items[item.id as keyof typeof t.experience.items];
              const position = {
                "--start": (item.start - YEARS[0]) / YEARS.length,
                "--size": (item.end - item.start) / YEARS.length,
              } as CSSProperties;
              return (
                <li key={item.id} className="timeline-row">
                  <div className={laneClass(item)} aria-hidden="true" style={position}>
                    <i />
                  </div>
                  <div className="timeline-text">
                    <h3>{copy.title}</h3>
                    <p className="timeline-place">
                      <b>{item.place}</b>, {copy.period}
                    </p>
                    <p className="timeline-description">{copy.description}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
