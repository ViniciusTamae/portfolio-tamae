import { useCallback, useRef } from "react";
import { useDesktop } from "../../../hooks/useMediaQuery";
import { clamp } from "../points/math";
import type { PointField } from "../points/PointField";
import { PointFigure } from "./PointFigure";

type Props = {
  count: number;
  label: string;
  caption: string;
  create: (canvas: HTMLCanvasElement) => PointField;
};

/** Número grande com um ponto para cada item contado; os dois crescem juntos com a rolagem. */
export function CountFigure({ count, label, caption, create }: Props) {
  const desktop = useDesktop();
  const numberRef = useRef<HTMLElement>(null);
  const showCount = useCallback(
    (progress: number) => {
      numberRef.current!.textContent = String(Math.round(count * clamp(progress * 1.02)));
    },
    [count],
  );

  return (
    <div>
      <p className="figure-number">
        <b aria-hidden="true" ref={numberRef}>{String(count)}</b>
        <span>
          <span className="sr-only">{count + " "}</span>
          {label}
        </span>
      </p>
      <PointFigure
        className="points-slot"
        create={create}
        start="top 92%"
        end={desktop ? "bottom 62%" : "bottom 70%"}
        onProgress={showCount}
      />
      <p className="figure-caption">{caption}</p>
    </div>
  );
}
