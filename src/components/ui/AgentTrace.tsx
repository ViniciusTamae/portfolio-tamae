import { useState, type CSSProperties } from "react";
import { useLanguage } from "../../i18n/LanguageContext";
import "./AgentTrace.css";

export function AgentTrace() {
  const { t } = useLanguage();
  const [highlighting, setHighlighting] = useState(false);
  const { label, example, replay, response, latency, status } = t.projects.trace;

  const lines = [
    '$ agent.run("atendimento-whatsapp")',
    "> tool_call: whatsapp.receive_message()",
    '> tool_call: crm.lookup_cliente("dpsp")',
    "< 200 OK · " + response + " · 118ms",
    '$ agent.trace.optimize("projeto-maria")',
    "< " + latency + " 3min00s → 1min30s (-50%)",
    "$ status",
    "< " + status,
  ];

  return (
    <details className="agent-trace" onToggle={(event) => {
      if (!event.currentTarget.open) setHighlighting(false);
    }}>
      <summary>{label} <code>agent.trace</code></summary>
      <p>{example}</p>
      <pre className="agent-trace-body" data-highlight={highlighting}>
        <code>
          {lines.map((line, index) => (
            <span
              key={line}
              style={{ "--trace-delay": index * 55 + "ms" } as CSSProperties}
              onAnimationEnd={index === lines.length - 1 ? () => setHighlighting(false) : undefined}
            >
              {line}{"\n"}
            </span>
          ))}
        </code>
      </pre>
      <button className="btn btn-secondary trace-replay" type="button" onClick={() => setHighlighting(true)}>
        {replay}
      </button>
    </details>
  );
}
