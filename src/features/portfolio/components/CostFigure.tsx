import { useCallback, useRef } from "react";
import { useLanguage } from "../../../i18n/LanguageContext";
import { clamp, mix } from "../points/math";
import { costField } from "../points/figures";
import { PointFigure } from "./PointFigure";
import "./CostFigure.css";

const BEFORE = 0.68;
const AFTER = 0.17;

/** De R$ 0,68 para R$ 0,17: cada ponto é um centavo e o número acompanha os que se apagam. */
export function CostFigure() {
  const { lang, t } = useLanguage();
  const copy = t.projects.cost;
  const valueRef = useRef<HTMLElement>(null);

  const showValue = useCallback(
    (progress: number) => {
      const value = mix(BEFORE, AFTER, clamp((progress - 0.5) / 0.5)).toFixed(2);
      valueRef.current!.textContent = "R$\u00a0" + (lang === "pt" ? value.replace(".", ",") : value);
    },
    [lang],
  );

  return (
    <div className="cost">
      <div>
        <p className="cost-value">
          <b aria-hidden="true" ref={valueRef}>{copy.afterValue}</b>
          <span>
            {copy.title}
            <span className="sr-only">
              {`: ${copy.before} ${copy.beforeValue}, ${copy.after} ${copy.afterValue}`}
            </span>
          </span>
        </p>
        <PointFigure
          className="points-slot"
          create={costField}
          start="top 88%"
          end="top 34%"
          onProgress={showValue}
        />
        <p className="figure-caption">{copy.eachDot}</p>
      </div>
      <div className="cost-notes">
        <h4>{copy.heading}</h4>
        <ul>
          {copy.how.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <p>{copy.detail}</p>
      </div>
    </div>
  );
}
