import { useEffect, useRef, useState } from "react";

// Moldura em arco desenhada em SVG com o tamanho real do retrato, para o
// traço poder "se desenhar" na entrada sem distorcer a espessura da linha.
function archPath(width: number, height: number, inset: number) {
  const w = width + inset * 2;
  const h = height + inset * 2;
  const rx = w * 0.46;
  const ry = h * 0.46;
  const r = 6;
  return [
    `M ${r} ${h}`,
    `Q 0 ${h} 0 ${h - r}`,
    `L 0 ${ry}`,
    `A ${rx} ${ry} 0 0 1 ${rx} 0`,
    `L ${w - rx} 0`,
    `A ${rx} ${ry} 0 0 1 ${w} ${ry}`,
    `L ${w} ${h - r}`,
    `Q ${w} ${h} ${w - r} ${h}`,
    "Z",
  ].join(" ");
}

export function PortraitFrame({ inset = 10 }: { inset?: number }) {
  const ref = useRef<SVGSVGElement>(null);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);

  useEffect(() => {
    const figure = ref.current?.parentElement;
    if (!figure) return;
    const measure = () => setSize({ w: figure.clientWidth, h: figure.clientHeight });
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(figure);
    return () => observer.disconnect();
  }, []);

  const w = (size?.w ?? 0) + inset * 2;
  const h = (size?.h ?? 0) + inset * 2;

  return (
    <svg
      ref={ref}
      className="hero-portrait-frame"
      aria-hidden="true"
      focusable="false"
      viewBox={`-1 -1 ${w + 2} ${h + 2}`}
      style={{ inset: -inset - 1 + "px" }}
    >
      {size && <path d={archPath(size.w, size.h, inset)} pathLength={1} />}
    </svg>
  );
}
