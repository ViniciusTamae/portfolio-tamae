import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCallback, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { messageTrace, type TraceBar } from "../../../data/messageTrace";
import { useDesktop, useReducedMotion } from "../../../hooks/useMediaQuery";
import { useLanguage } from "../../../i18n/LanguageContext";
import { useMotion } from "../hooks/useMotion";
import "./MessageTrace.css";

const tones = ["model", "tool", "data", "quality"] as const;

function groupByLane(bars: TraceBar[]) {
  const lanes = new Map<TraceBar["lane"], TraceBar[]>();
  for (const bar of bars) lanes.set(bar.lane, [...(lanes.get(bar.lane) ?? []), bar]);
  return [...lanes];
}

function barClass(kind: TraceBar["kind"]) {
  if (kind === "waiting") return "trace-bar is-waiting";
  if (kind === "free") return "trace-bar is-free";
  return "trace-bar";
}

/** Põe cada rótulo dentro da barra, ao lado dela, antes dela ou o esconde, conforme o espaço. */
function placeLabels(rows: HTMLElement) {
  for (const track of rows.querySelectorAll(".trace-track")) {
    const bars = track.querySelectorAll<HTMLElement>(".trace-bar");
    for (const bar of bars) {
      if (bar.matches(".is-waiting, .is-free")) continue;
      const label = bar.querySelector("b")!;
      bar.classList.remove("label-inside", "label-before");
      label.hidden = false;
      const width = bar.clientWidth;
      const start = Number(bar.dataset.start);
      const size = Number(bar.dataset.size);
      if (label.offsetWidth <= size * width) bar.classList.add("label-inside");
      else if (bars.length > 1) label.hidden = true;
      else if ((start + size) * width + label.offsetWidth > width) bar.classList.add("label-before");
    }
  }
}

/** O caminho de uma mensagem nas três fases da MarIA: rolagem no computador, abas no celular. */
export function MessageTrace() {
  const { lang, t } = useLanguage();
  const copy = t.projects.messageTrace;
  const desktop = useDesktop();
  const reduced = useReducedMotion();
  // `run` muda quando a animação deve tocar de novo.
  const [{ stage, run }, setTrace] = useState({ stage: 0, run: 0 });
  const rootRef = useRef<HTMLDivElement>(null);
  const rowsRef = useRef<HTMLDivElement>(null);
  const playedRun = useRef(0);

  const show = useCallback((next: number, replay = false) => {
    setTrace((current) =>
      current.stage === next && !replay ? current : { stage: next, run: current.run + 1 },
    );
  }, []);

  useMotion(() => {
    if (desktop) return;
    ScrollTrigger.create({
      trigger: rowsRef.current,
      start: "top 78%",
      once: true,
      onEnter: () => setTrace((current) => ({ ...current, run: current.run + 1 })),
    });
  }, [desktop]);

  // Fora do useMotion: no computador não há abas, então a fase segue a leitura também com movimento reduzido.
  useLayoutEffect(() => {
    if (!desktop) return;
    const steps = [...rootRef.current!.querySelectorAll(".trace-step")];
    function followReading() {
      const line = window.innerHeight * 0.55;
      const reached = steps.filter((step) => step.getBoundingClientRect().top <= line).length;
      show(Math.max(0, reached - 1));
    }
    const trigger = ScrollTrigger.create({
      trigger: rootRef.current,
      start: "top bottom",
      end: "bottom top",
      onUpdate: followReading,
      onRefresh: followReading,
    });
    return () => trigger.kill();
  }, [desktop, show]);

  useLayoutEffect(() => {
    const rows = rowsRef.current!;
    placeLabels(rows);
    const observer = new ResizeObserver(() => placeLabels(rows));
    observer.observe(rows);
    let active = true;
    document.fonts.ready.then(() => active && placeLabels(rows));
    return () => {
      active = false;
      observer.disconnect();
    };
  }, [stage, run, lang, desktop]);

  useLayoutEffect(() => {
    if (run === playedRun.current) return;
    playedRun.current = run;
    if (reduced) return;
    const bars = [...rowsRef.current!.querySelectorAll<HTMLElement>(".trace-bar")];
    const timeline = gsap.timeline();
    for (const bar of bars) {
      const start = Number(bar.dataset.start) * 1.3;
      timeline
        .from(
          bar.querySelector("i"),
          { scaleX: 0, duration: Math.max(0.18, Number(bar.dataset.size) * 1.3), ease: "none" },
          start,
        )
        .from(bar.querySelector("b"), { opacity: 0, duration: 0.2 }, start + 0.1);
    }
    // Se o movimento reduzido for ligado no meio da animação, as barras já ficam completas.
    return () => {
      timeline.progress(1);
    };
  }, [run, reduced]);

  const lanes = groupByLane(messageTrace[stage]);

  return (
    <div className="trace-layout" ref={rootRef}>
      {desktop ? (
        <div>
          {copy.stages.map((item, index) => (
            <div key={index} className={"trace-step" + (index === stage ? " is-on" : "")}>
              <h4>{item.title}</h4>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="trace-tabs" role="group" aria-label={copy.controlLabel}>
          {copy.stages.map((item, index) => (
            <button key={index} type="button" aria-pressed={index === stage} onClick={() => show(index)}>
              {item.title}
            </button>
          ))}
        </div>
      )}
      <div className="trace-pin">
        <div className="trace" aria-hidden="true">
          <div className="trace-head">
            {copy.title}
            <span>{copy.note}</span>
          </div>
          <div className={"trace-rows" + (lanes.length < 3 ? " is-short" : "")} ref={rowsRef}>
            {lanes.map(([lane, bars]) => (
              // A chave nova recria a linha limpa a cada fase, idioma e repetição.
              <div className="trace-row" key={`${lang}-${run}-${lane}`}>
                <span>{lane in copy.lanes ? copy.lanes[lane as keyof typeof copy.lanes] : lane}</span>
                <div className="trace-track">
                  {bars.map((bar) => (
                    <div
                      key={bar.start}
                      className={barClass(bar.kind)}
                      data-start={bar.start}
                      data-size={bar.size}
                      style={
                        { "--start": bar.start, "--size": bar.size, "--tone": `var(--${bar.kind})` } as CSSProperties
                      }
                    >
                      <i />
                      <b>{copy.labels[bar.label]}</b>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="trace-legend">
            {tones.map((tone) => (
              <span key={tone} style={{ "--tone": `var(--${tone})` } as CSSProperties}>
                {copy.tones[tone]}
              </span>
            ))}
          </div>
        </div>
        {!desktop && (
          <p className="trace-tab-text" aria-live="polite">
            {copy.stages[stage].text}
          </p>
        )}
      </div>
    </div>
  );
}
