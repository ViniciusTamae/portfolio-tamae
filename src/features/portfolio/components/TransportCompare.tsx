import { useId, useState } from "react";
import { useLanguage } from "../../../i18n/LanguageContext";
import "./TransportCompare.css";

type Mode = "before" | "after";
const modes: Mode[] = ["before", "after"];

// Fluxo "Depois" (Sistema A → RabbitMQ → Sistema B) com as mesmas peças do
// comparador. É usado parado na capa do card do MarIA.
export function TransportAfterFlow() {
  const { t } = useLanguage();
  const copy = t.projects.transport;

  return (
    <ol className="compare-flow" role="list">
      <li className="compare-node">{copy.systemA}</li>
      <li className="compare-node compare-broker">
        <strong>RabbitMQ</strong>
        <span>{copy.after.broker}</span>
      </li>
      <li className="compare-node">{copy.systemB}</li>
    </ol>
  );
}

// Comparador Antes/Depois da comunicação entre sistemas do MarIA.
// Só anima depois que a pessoa troca o estado; a primeira renderização é estática.
export function TransportCompare() {
  const { t } = useLanguage();
  const copy = t.projects.transport;
  const labels = t.projects.cost;
  const [mode, setMode] = useState<Mode>("before");
  const [switches, setSwitches] = useState(0);
  const id = useId();
  const panelId = `${id}-panel`;
  const state = copy[mode];

  const select = (next: Mode) => {
    if (next === mode) return;
    setMode(next);
    setSwitches((count) => count + 1);
  };

  return (
    <figure className="case-compare" data-mode={mode}>
      <figcaption>{copy.title}</figcaption>
      <div className="compare-toggle" role="group" aria-label={copy.controlLabel}>
        {modes.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={mode === option}
            aria-controls={panelId}
            onClick={() => select(option)}
          >
            {labels[option]}
          </button>
        ))}
      </div>

      <div id={panelId} className="compare-panel">
        <p className="compare-status" aria-live="polite">
          <strong>{labels[mode]} · {state.transport}</strong>{" "}
          <span>{state.summary}</span>
        </p>

        <ol key={`${mode}-${switches}`} className="compare-flow" role="list" data-animate={switches > 0 || undefined}>
          <li className="compare-node">{copy.systemA}</li>
          {mode === "before" ? (
            <li className="compare-link">
              <span className="compare-arrow">{copy.before.request}</span>
              <span className="compare-arrow compare-arrow-back">{copy.before.response}</span>
            </li>
          ) : (
            <li className="compare-node compare-broker">
              <strong>RabbitMQ</strong>
              <span>{copy.after.broker}</span>
            </li>
          )}
          <li className="compare-node">{copy.systemB}</li>
        </ol>

        {mode === "after" && <p className="compare-detail">{copy.after.detail}</p>}
        <p className="compare-note">{copy.note}</p>
      </div>
    </figure>
  );
}
