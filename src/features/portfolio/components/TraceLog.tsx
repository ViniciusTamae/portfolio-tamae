import { useLanguage } from "../../../i18n/LanguageContext";

/** Registro técnico de exemplo do agente; o visual está em MessageTrace.css. */
export function TraceLog() {
  const { t } = useLanguage();
  const { label, example, response, latency, status } = t.projects.trace;
  const lines = [
    '$ agent.run("atendimento-whatsapp")',
    "> tool_call: whatsapp.receive_message()",
    '> tool_call: crm.lookup_cliente("dpsp")',
    `< 200 OK · ${response} · 118ms`,
    '$ agent.trace.optimize("projeto-maria")',
    `< ${latency} 3min00s → 1min30s (-50%)`,
    "$ status",
    `< ${status}`,
  ];

  return (
    <details className="trace-log">
      <summary>{label}</summary>
      <p>{example}</p>
      <pre>
        {lines.map((line, index) => (
          <span key={index}>
            {line.startsWith("$") ? <b>{line}</b> : line}
            {index < lines.length - 1 && "\n"}
          </span>
        ))}
      </pre>
    </details>
  );
}
