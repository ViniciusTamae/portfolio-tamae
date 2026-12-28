import gsap from "gsap";
import { useRef } from "react";
import { useDesktop } from "../../../hooks/useMediaQuery";
import { useLanguage } from "../../../i18n/LanguageContext";
import { useMotion } from "../hooks/useMotion";
import "./Pipeline.css";

/** Etapas do sistema de agentes, com a aprovação humana (losango) entre elas. */
export function Pipeline() {
  const { t } = useLanguage();
  const copy = t.projects.pipeline;
  const desktop = useDesktop();
  const listRef = useRef<HTMLOListElement>(null);

  useMotion(() => {
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: listRef.current,
        start: "top 82%",
        end: desktop ? "top 38%" : "bottom 60%",
        scrub: 0.4,
      },
    });
    listRef.current!.querySelectorAll("li").forEach((step, index) => {
      timeline
        .from(step.querySelector("u"), { [desktop ? "scaleX" : "scaleY"]: 0, duration: 1, ease: "none" }, index)
        .from(step.querySelector("em"), { scale: 0, opacity: 0, duration: 0.3 }, index + 0.45);
    });
  }, [desktop]);

  return (
    <>
      <ol className="pipeline" aria-label={copy.label} ref={listRef}>
        {copy.steps.map((step, index) => (
          <li key={index}>
            {step}
            <u aria-hidden="true" />
            <em aria-hidden="true" />
          </li>
        ))}
      </ol>
      <p className="pipeline-legend">
        <span>
          <i aria-hidden="true" />
          {copy.gate}
        </span>
      </p>
    </>
  );
}
