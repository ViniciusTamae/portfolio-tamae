import type { Tone } from "../../../data/tones";

export type PointColor = Tone | "ink" | "muted";

const names: PointColor[] = ["model", "tool", "data", "quality", "ink", "muted"];
const palette = {} as Record<PointColor, string>;
const listeners = new Set<() => void>();
let observer: MutationObserver | null = null;

function readPalette() {
  const styles = getComputedStyle(document.documentElement);
  for (const name of names) palette[name] = styles.getPropertyValue("--" + name).trim();
}

/** Cor do tema atual; aceita também uma cor pronta, como as tiradas da foto. */
export const colorOf = (color: string) => palette[color as PointColor] ?? color;

/** Avisa quando o tema muda, já com as cores novas. */
export function onPaletteChange(listener: () => void) {
  if (!observer) {
    readPalette();
    observer = new MutationObserver(() => {
      readPalette();
      listeners.forEach((notify) => notify());
    });
    observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
