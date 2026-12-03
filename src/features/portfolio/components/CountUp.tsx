import { useEffect, useState } from "react";

type CountUpProps = {
  /** Valor inicial da contagem. */
  from: number;
  /** Valor final; o texto final exibido é sempre `finalText`. */
  to: number;
  /** Texto definitivo (o mesmo das traduções), lido por leitores de tela. */
  finalText: string;
  /** Formata os valores intermediários. */
  format: (value: number) => string;
  /** Começa a contar quando true (ex.: bloco entrou na tela). */
  start: boolean;
  durationMs?: number;
};

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

// Só anima quando o navegador consegue disparar o início e o movimento é permitido.
const canAnimate = () =>
  typeof window !== "undefined" &&
  typeof IntersectionObserver !== "undefined" &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Contagem decorativa: leitores de tela recebem só o valor final.
export function CountUp({ from, to, finalText, format, start, durationMs = 950 }: CountUpProps) {
  // Antes de entrar na tela já mostra o valor inicial, para não piscar o final.
  const [value, setValue] = useState<number | null>(() => (canAnimate() ? from : null));

  useEffect(() => {
    if (!start) return;
    if (!canAnimate()) {
      setValue(null);
      return;
    }

    let frame = 0;
    const startedAt = performance.now();
    function tick(now: number) {
      const progress = Math.min((now - startedAt) / durationMs, 1);
      setValue(progress < 1 ? from + (to - from) * easeOut(progress) : null);
      if (progress < 1) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [start, from, to, durationMs]);

  return (
    <>
      <span aria-hidden="true">{value === null ? finalText : format(value)}</span>
      <span className="sr-only">{finalText}</span>
    </>
  );
}
