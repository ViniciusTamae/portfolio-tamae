import { clamp, seededRandom } from "./math";
import { colorOf, type PointColor } from "./palette";
import { dot, PointField, type MakePoints, type Point } from "./PointField";

export const SCREENS = 321;
export const TESTS = 116;
/** Uma tela ou um teste por ponto: a abertura e o fechamento usam a mesma soma. */
const TOTAL = SCREENS + TESTS;

function gridColumns(width: number, round: boolean) {
  return round ? Math.max(14, Math.round(width / 22)) : Math.max(20, Math.round(width / 25));
}

/** Quadro com `count` itens, um por ponto. */
function grid(canvas: HTMLCanvasElement, count: number, round: boolean, color: PointColor) {
  const make: MakePoints = (width, height) => {
    const random = seededRandom(count);
    const columns = gridColumns(width, round);
    const cell = width / columns;
    return Array.from({ length: count }, (_, index) => ({
      x: ((index % columns) + 0.5) * cell,
      y: (Math.floor(index / columns) + 0.5) * cell,
      fromX: width * (0.5 + (random() - 0.5) * 1.5),
      fromY: height * (0.5 + (random() - 0.5) * 2),
      order: (index / count) * 0.85 + random() * 0.15,
      size: cell * (round ? 0.5 : 0.66),
      round,
      color,
    }));
  };
  return new PointField(canvas, {
    bleed: 24,
    make,
    heightFor(width) {
      const columns = gridColumns(width, round);
      return Math.ceil(count / columns) * (width / columns);
    },
  });
}

export const screensField = (canvas: HTMLCanvasElement) => grid(canvas, SCREENS, false, "model");
export const testsField = (canvas: HTMLCanvasElement) => grid(canvas, TESTS, true, "quality");

type CostPoint = Point & { row: number; column: number };

const COST_COLUMNS = 17;

/** 68 pontos de R$ 0,01 que acendem; na segunda metade, só 17 continuam acesos. */
class CostField extends PointField<CostPoint> {
  constructor(canvas: HTMLCanvasElement) {
    super(canvas, {
      make(width) {
        const cell = width / COST_COLUMNS;
        return Array.from({ length: 68 }, (_, index) => {
          const column = index % COST_COLUMNS;
          const row = Math.floor(index / COST_COLUMNS);
          const x = (column + 0.5) * cell;
          const y = (row + 0.5) * cell;
          return { x, y, fromX: x, fromY: y, order: 0, size: cell * 0.66, round: true, color: "tool", row, column };
        });
      },
    });
  }

  protected paint(context: CanvasRenderingContext2D) {
    const filling = clamp(this.progress / 0.45);
    const emptying = clamp((this.progress - 0.5) / 0.5);
    for (const { x, y, size, row, column } of this.points) {
      const across = column / COST_COLUMNS;
      const stays = row === 3;
      const lit = clamp(filling * 2 - (across + row * 0.12));
      const off = stays ? 0 : clamp(emptying * 2.2 - across - row * 0.1);
      if (off < 1) {
        context.globalAlpha = lit * (1 - off);
        context.fillStyle = colorOf(stays && emptying > 0 ? "quality" : "tool");
        dot(context, x, y, size / 2);
      }
      if (off > 0) {
        context.globalAlpha = off;
        context.strokeStyle = colorOf("muted");
        context.lineWidth = 1;
        context.beginPath();
        context.arc(x, y, Math.max(0, size / 2 - 1), 0, Math.PI * 2);
        context.stroke();
      }
    }
  }
}

export const costField = (canvas: HTMLCanvasElement) => new CostField(canvas);

/** Pontos que preenchem as letras em um quadro de 600 x 300, no maior passo que dá pelo menos TOTAL. */
function sampleInitials() {
  const sheet = document.createElement("canvas");
  sheet.width = 600;
  sheet.height = 300;
  const context = sheet.getContext("2d")!;
  context.font = '800 300px "Hubot Sans"';
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText("VT", 300, 160);
  const { data } = context.getImageData(0, 0, 600, 300);
  let spots: [number, number][] = [];
  let step = 16;
  for (; step > 5; step -= 0.5) {
    spots = [];
    for (let y = step / 2; y < 300; y += step) {
      for (let x = step / 2; x < 600; x += step) {
        if (data[(Math.floor(y) * 600 + Math.floor(x)) * 4 + 3] > 140) spots.push([x, y]);
      }
    }
    if (spots.length >= TOTAL) break;
  }
  return { spots, step };
}

const initialsColors: PointColor[] = ["model", "model", "model", "tool", "data", "quality"];

export const initialsField = (canvas: HTMLCanvasElement) =>
  new PointField(canvas, {
    bleed: 60,
    make(width, height) {
      const { spots, step } = sampleInitials();
      const random = seededRandom(3);
      const scale = Math.min(width / 500, height / 260);
      return spots.map(([x, y]) => ({
        x: width / 2 + (x - 300) * scale,
        y: height / 2 + (y - 150) * scale,
        fromX: width * (0.5 + (random() - 0.5) * 2),
        fromY: height * (0.5 + (random() - 0.5) * 2),
        order: random(),
        size: step * scale * 0.62,
        round: true,
        color: initialsColors[Math.floor(random() * 6)],
      }));
    },
  });
