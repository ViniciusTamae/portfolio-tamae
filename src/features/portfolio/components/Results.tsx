import gsap from "gsap";
import { useRef, type CSSProperties } from "react";
import { results } from "../../../data/results";
import { useLanguage } from "../../../i18n/LanguageContext";
import { useMotion } from "../hooks/useMotion";
import "./Results.css";

export function Results() {
  const { t } = useLanguage();
  const rootRef = useRef<HTMLDivElement>(null);

  useMotion(() => {
    gsap.from(rootRef.current!.querySelectorAll(".results-bars i + i"), {
      scaleX: 0,
      duration: 1,
      ease: "expo.out",
      stagger: 0.1,
      scrollTrigger: { trigger: rootRef.current, start: "top 96%", once: true },
    });
  }, []);

  return (
    <div className="results" ref={rootRef}>
      <div className="wrap">
        <h2 className="sr-only">{t.results.title}</h2>
        <dl>
          {results.map(({ id, tone, before, after }) => {
            const copy = t.results.items[id];
            return (
              <div key={id}>
                <dt>{copy.label}</dt>
                <dd>
                  <s>{copy.before}</s>
                  {copy.after}
                  <span className="results-bars" aria-hidden="true" style={{ "--tone": `var(--${tone})` } as CSSProperties}>
                    <i style={{ "--value": before + "%" } as CSSProperties} />
                    <i style={{ "--value": after + "%" } as CSSProperties} />
                  </span>
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </div>
  );
}
