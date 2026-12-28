import gsap from "gsap";
import {
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type MutableRefObject,
  type PointerEvent,
} from "react";
import { profile } from "../../../data/profile";
import { topics } from "../../../data/topics";
import { useDesktop, useReducedMotion } from "../../../hooks/useMediaQuery";
import { useLanguage } from "../../../i18n/LanguageContext";
import { PauseIcon, PlayIcon } from "../../../components/ui/icons";
import { useLeticia } from "../../leticia/LeticiaContext";
import { useMotion } from "../hooks/useMotion";
import { TopicCloudField } from "../points/TopicCloudField";
import { portraitUrl } from "../portrait";

const STORAGE_KEY = "portfolio-particles";

function wasPaused() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "paused";
  } catch {
    return false;
  }
}

/** Foto da abertura cercada pela nuvem de pontos com os assuntos do site. */
export function TopicCloud({ fieldRef }: { fieldRef: MutableRefObject<TopicCloudField | null> }) {
  const { t } = useLanguage();
  const { highlight, chatBox } = useLeticia();
  const desktop = useDesktop();
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(wasPaused);
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerFrame = useRef(0);

  useLayoutEffect(() => {
    const field = new TopicCloudField(canvasRef.current!);
    field.progress = 1;
    field.mount();
    fieldRef.current = field;
    return () => {
      field.destroy();
      fieldRef.current = null;
    };
  }, [fieldRef]);

  // A nuvem sobe e some conforme a página rola.
  useMotion(() => {
    const field = fieldRef.current!;
    gsap.to(field, {
      lift: 1,
      ease: "none",
      onUpdate: () => field.draw(),
      scrollTrigger: { trigger: boxRef.current, start: "top top+=60", end: "bottom top+=60", scrub: 0.3 },
    });
    return () => {
      field.lift = 0;
      field.draw();
    };
  }, [desktop]);

  // Um só relógio para o movimento contínuo, desligado fora da tela, na pausa e com a aba escondida.
  useLayoutEffect(() => {
    if (reduced || paused) return;
    const field = fieldRef.current!;
    let elapsed = 0;
    let frame = 0;
    const tick = (_time: number, delta: number) => {
      if (field.hasPortrait) return;
      elapsed += Math.min(delta, 50) / 1000;
      // Em telas menores, metade dos quadros basta.
      if (!desktop && ++frame % 2) return;
      field.float(elapsed);
      elapsed = 0;
      field.draw();
    };
    const observer = new IntersectionObserver(([entry]) => {
      gsap.ticker.remove(tick);
      if (entry.isIntersecting) gsap.ticker.add(tick);
    });
    observer.observe(boxRef.current!);
    return () => {
      observer.disconnect();
      gsap.ticker.remove(tick);
    };
  }, [fieldRef, reduced, paused, desktop]);

  // Acende os assuntos citados na conversa com a LeticIA.
  useLayoutEffect(() => {
    const field = fieldRef.current!;
    if (!highlight) {
      field.highlight = null;
      field.heat = 0;
      field.draw();
      return;
    }
    field.highlight = {
      topics: new Set(highlight.topics),
      origin() {
        const box = highlight.from === "chat" ? chatBox() : null;
        return box ? field.toLocal(box.left + 6, box.top + 40) : field.besideForm();
      },
    };
    field.heat = reduced ? 1 : 0;
    field.draw();
    if (reduced) return;
    const tween = gsap.to(field, { heat: 1, duration: 1.1, ease: "power2.out", onUpdate: () => field.draw() });
    return () => {
      tween.kill();
    };
  }, [fieldRef, highlight, chatBox, reduced]);

  function movePointer(event: PointerEvent) {
    const field = fieldRef.current;
    if (!field || reduced || event.pointerType !== "mouse") return;
    const [x, y] = field.toLocal(event.clientX, event.clientY);
    field.pointer = { x, y };
    cancelAnimationFrame(pointerFrame.current);
    pointerFrame.current = requestAnimationFrame(() => fieldRef.current?.draw());
  }

  function releasePointer() {
    const field = fieldRef.current;
    if (!field) return;
    field.pointer = null;
    field.draw();
  }

  function togglePause() {
    setPaused(!paused);
    try {
      window.localStorage.setItem(STORAGE_KEY, paused ? "playing" : "paused");
    } catch {
      // Sem storage: a pausa vale só para esta sessão.
    }
  }

  return (
    <div className="topic-cloud" ref={boxRef} onPointerMove={movePointer} onPointerLeave={releasePointer}>
      <canvas ref={canvasRef} aria-hidden="true" />
      <div className={"topic-labels" + (highlight ? " has-selection" : "")} aria-hidden="true">
        {topics.map(({ id, tone, x, y }) => (
          <i
            key={id}
            className={highlight?.topics.includes(id) ? "is-on" : undefined}
            style={{ left: x * 100 + "%", top: y * 100 + "%", "--tone": `var(--${tone})` } as CSSProperties}
          >
            {t.topics[id]}
          </i>
        ))}
      </div>
      <figure className="portrait">
        <img src={portraitUrl} width="390" height="596" alt={profile.name} />
      </figure>
      {!reduced && (
        <button
          type="button"
          className="motion-toggle"
          onClick={togglePause}
          aria-label={paused ? t.hero.playMotion : t.hero.pauseMotion}
        >
          {paused ? <PlayIcon /> : <PauseIcon />}
        </button>
      )}
    </div>
  );
}
