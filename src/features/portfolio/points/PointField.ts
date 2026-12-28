import { clamp, easeOut, mix } from "./math";
import { colorOf, onPaletteChange, type PointColor } from "./palette";

export type Point = {
  /** Lugar final. */
  x: number;
  y: number;
  /** De onde o ponto sai, espalhado. */
  fromX: number;
  fromY: number;
  /** Vez na fila de chegada, de 0 a 1. */
  order: number;
  size: number;
  round: boolean;
  color: PointColor;
};

export type MakePoints<P extends Point = Point> = (width: number, height: number) => P[];

type Options<P extends Point> = {
  make: MakePoints<P>;
  /** Folga em volta do bloco para os pontos que chegam de fora. */
  bleed?: number;
  /** Altura do bloco a partir da largura, quando é a figura que manda na altura. */
  heightFor?: (width: number) => number;
};

/**
 * Figura feita de pontos em um <canvas> dentro do próprio bloco, para rolar junto com a página.
 * `progress` vai de 0 (espalhada) a 1 (montada); quem anima muda o valor e chama `draw()`.
 */
export class PointField<P extends Point = Point> {
  progress = 0;
  /** Chamado depois que o bloco muda de tamanho. */
  onResize: (() => void) | null = null;

  protected points: P[] = [];
  protected width = 0;
  protected height = 0;

  private readonly box: HTMLElement;
  private readonly context: CanvasRenderingContext2D | null;
  private readonly bleed: number;
  private ratio = 1;
  private stopPalette: (() => void) | null = null;
  private observer: ResizeObserver | null = null;

  constructor(
    protected readonly canvas: HTMLCanvasElement,
    private readonly options: Options<P>,
  ) {
    this.box = canvas.parentElement!;
    this.context = canvas.getContext("2d");
    this.bleed = options.bleed ?? 0;
  }

  mount() {
    this.stopPalette = onPaletteChange(() => this.draw());
    this.measure();
    this.observer = new ResizeObserver(() => {
      if (this.measure()) this.onResize?.();
    });
    this.observer.observe(this.box);
  }

  destroy() {
    this.stopPalette?.();
    this.observer?.disconnect();
    this.onResize = null;
  }

  /** Refaz a figura no tamanho atual do bloco. Devolve false se nada mudou. */
  measure(force = false) {
    const { box, bleed, canvas, options } = this;
    const width = box.clientWidth;
    if (options.heightFor) box.style.height = options.heightFor(width) + "px";
    const height = box.clientHeight;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    if (!force && width === this.width && height === this.height && ratio === this.ratio) return false;

    this.width = width;
    this.height = height;
    this.ratio = ratio;
    canvas.width = (width + 2 * bleed) * ratio;
    canvas.height = (height + 2 * bleed) * ratio;
    Object.assign(canvas.style, {
      position: "absolute",
      left: -bleed + "px",
      top: -bleed + "px",
      width: width + 2 * bleed + "px",
      height: height + 2 * bleed + "px",
      pointerEvents: "none",
    });
    this.points = options.make(width, height);
    this.arrange();
    this.draw();
    return true;
  }

  draw() {
    const { context, ratio, bleed, width, height } = this;
    if (!context) return;
    context.setTransform(ratio, 0, 0, ratio, bleed * ratio, bleed * ratio);
    context.clearRect(-bleed, -bleed, width + 2 * bleed, height + 2 * bleed);
    this.paint(context);
    context.globalAlpha = 1;
  }

  /** Gancho para preparar o que depende dos pontos recém-criados. */
  protected arrange() {}

  protected paint(context: CanvasRenderingContext2D) {
    for (const point of this.points) {
      const [x, y, arrival] = this.positionOf(point);
      context.globalAlpha = arrival;
      context.fillStyle = colorOf(point.color);
      if (point.round) dot(context, x, y, point.size / 2);
      else context.fillRect(x - point.size / 2, y - point.size / 2, point.size, point.size);
    }
  }

  /** Posição com o progresso atual e o quanto o ponto já chegou, de 0 a 1. */
  protected positionOf(point: P): [x: number, y: number, arrival: number] {
    const arrival = easeOut(clamp(this.progress * 1.5 - point.order * 0.5));
    return [mix(point.fromX, point.x, arrival), mix(point.fromY, point.y, arrival), arrival];
  }
}

export function dot(context: CanvasRenderingContext2D, x: number, y: number, radius: number) {
  context.beginPath();
  context.arc(x, y, Math.max(0, radius), 0, Math.PI * 2);
  context.fill();
}

export function line(context: CanvasRenderingContext2D, fromX: number, fromY: number, toX: number, toY: number) {
  context.beginPath();
  context.moveTo(fromX, fromY);
  context.lineTo(toX, toY);
  context.stroke();
}
