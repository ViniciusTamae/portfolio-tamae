import gsap from "gsap";
import { useLayoutEffect, useRef } from "react";
import { useDesktop, useReducedMotion } from "../../../hooks/useMediaQuery";
import { useMotion } from "../hooks/useMotion";
import type { PointField } from "../points/PointField";

type Props = {
  className: string;
  /** Cria a figura; precisa ser uma função estável, de fora do componente. */
  create: (canvas: HTMLCanvasElement) => PointField;
  /** Trecho da rolagem em que a figura se monta. */
  start: string;
  end: string;
  scrub?: number;
  onProgress?: (progress: number) => void;
};

/** Figura de pontos que se monta com a rolagem; com movimento reduzido já nasce pronta. */
export function PointFigure({ className, create, start, end, scrub = 0.4, onProgress }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fieldRef = useRef<PointField | null>(null);
  const progressRef = useRef(onProgress);
  const reduced = useReducedMotion();
  const desktop = useDesktop();

  // Roda a cada renderização: o texto ligado à figura (o custo, por exemplo) pode ter mudado de idioma.
  useLayoutEffect(() => {
    progressRef.current = onProgress;
    if (fieldRef.current) onProgress?.(fieldRef.current.progress);
  });

  useLayoutEffect(() => {
    const field = create(canvasRef.current!);
    field.mount();
    fieldRef.current = field;
    return () => {
      field.destroy();
      fieldRef.current = null;
    };
  }, [create]);

  useMotion(() => {
    const field = fieldRef.current!;
    const update = () => {
      field.draw();
      progressRef.current?.(field.progress);
    };
    field.progress = 0;
    update();
    gsap.to(field, {
      progress: 1,
      ease: "none",
      onUpdate: update,
      scrollTrigger: { trigger: canvasRef.current!.parentElement, start, end, scrub },
    });
  }, [create, desktop, start, end, scrub]);

  useLayoutEffect(() => {
    const field = fieldRef.current;
    if (!reduced || !field) return;
    field.progress = 1;
    field.draw();
    progressRef.current?.(1);
  }, [create, reduced]);

  return (
    <div className={className}>
      <canvas ref={canvasRef} aria-hidden="true" />
    </div>
  );
}
