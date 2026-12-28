import { topics, type TopicId } from "../../../data/topics";
import { clamp, easeOut, mix, seededRandom } from "./math";
import { colorOf } from "./palette";
import { dot, line, PointField, type Point } from "./PointField";

type Box = { x: number; y: number; width: number; height: number };

type TopicPoint = Point & {
  topic: number;
  centerX: number;
  centerY: number;
  /** Flutuação: fases, velocidade, desvio atual e pulso do tamanho. */
  phaseA: number;
  phaseB: number;
  speed: number;
  driftX: number;
  driftY: number;
  pulse: number;
};

/** Ponto do retrato da abertura. */
type FigurePoint = {
  x: number;
  y: number;
  order: number;
  /** Claro o bastante para ser parte do rosto ou da roupa: some quando a foto acende. */
  bright: boolean;
  color: string;
  radius: number;
  fromFace: number;
  angle: number;
  distance: number;
  twist: number;
  throwOut: number;
};

type Figure = {
  bottom: number;
  centerX: number;
  centerY: number;
  farthest: number;
  /** Um por ponto da nuvem, na mesma ordem: são estes que viram os assuntos. */
  travellers: FigurePoint[];
  fading: FigurePoint[];
};

type Signal = { link: number; position: number };

type Highlight = { topics: ReadonlySet<TopicId>; origin: () => [x: number, y: number] };

/** Placed: x, y, opacidade, presença (0 no retrato, 1 na nuvem) e raio. */
type Placed = [x: number, y: number, alpha: number, presence: number, radius: number];

const BLEED = 60;
const NARROW = 560;

function makePoints(width: number, height: number): TopicPoint[] {
  const random = seededRandom(11);
  const spread = () => (random() + random() + random() - 1.5) / 1.5;
  return topics.flatMap((topic, index) =>
    Array.from({ length: topic.points }, (_, position) => {
      const reach = position % 5 === 0 ? 2.1 : 1;
      return {
        topic: index,
        color: topic.tone,
        x: topic.x * width + spread() * width * 0.13 * reach,
        y: topic.y * height + spread() * height * 0.15 * reach,
        fromX: width * (0.5 + (random() - 0.5) * 1.5),
        fromY: height * (0.5 + (random() - 0.5) * 1.3),
        order: random(),
        size: 2 + random() * 2.4,
        round: true,
        centerX: topic.x * width,
        centerY: topic.y * height,
        phaseA: random() * 6.28,
        phaseB: random() * 6.28,
        speed: 0.45 + random() * 0.55,
        driftX: 0,
        driftY: 0,
        pulse: 1,
      };
    }),
  );
}

/** Liga cada ponto ao vizinho mais próximo do mesmo assunto. */
function linkNeighbours(points: TopicPoint[]) {
  const links: [number, number][] = [];
  points.forEach((point, index) => {
    let nearest = -1;
    let shortest = Infinity;
    points.forEach((other, position) => {
      if (position === index || other.topic !== point.topic) return;
      const distance = (other.x - point.x) ** 2 + (other.y - point.y) ** 2;
      if (distance < shortest) {
        shortest = distance;
        nearest = position;
      }
    });
    if (nearest > index || (nearest > -1 && index % 2)) links.push([index, nearest]);
  });
  return links;
}

/** Mapa de assuntos da abertura: monta o retrato, vira a nuvem e segue em movimento. */
export class TopicCloudField extends PointField<TopicPoint> {
  /** 0 a 1: o quanto a nuvem já subiu e sumiu com a rolagem. */
  lift = 0;
  /** 0 a 1: força do destaque nos assuntos citados na conversa. */
  heat = 0;
  highlight: Highlight | null = null;
  pointer: { x: number; y: number } | null = null;
  /** 0 a 1: montagem do retrato e, depois, a onda que acende a foto. */
  assembly = 0;
  spread = 0;

  private links: [number, number][] = [];
  private signals: Signal[] = [];
  private figure: Figure | null = null;
  private time = 0;

  constructor(canvas: HTMLCanvasElement) {
    super(canvas, { bleed: BLEED, make: makePoints });
  }

  get hasPortrait() {
    return this.figure !== null;
  }

  protected arrange() {
    this.links = linkNeighbours(this.points);
    this.signals = Array.from({ length: this.width < NARROW ? 10 : 18 }, () => this.newSignal(1.5));
    this.float(0);
  }

  private newSignal(delay: number): Signal {
    return { link: Math.floor(Math.random() * this.links.length), position: -Math.random() * delay };
  }

  /**
   * Movimento contínuo: cada assunto gira devagar em volta do próprio nome,
   * cada ponto flutua e pequenos sinais correm pelas ligações.
   */
  float(seconds: number) {
    this.time += seconds;
    const { time, width, height } = this;
    const ratio = (height / Math.max(1, width)) * 1.15 || 1;
    const reach = width < NARROW ? 4 : 7;
    for (const point of this.points) {
      const angle = time * 0.075 * (point.topic % 2 ? 1 : -1);
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const dx = point.x - point.centerX;
      const dy = point.y - point.centerY;
      const { speed, phaseA, phaseB } = point;
      point.driftX =
        dx * cos - (dy / ratio) * sin - dx +
        reach * (Math.sin(time * speed + phaseA) + 0.5 * Math.sin(time * speed * 1.9 + phaseB));
      point.driftY =
        dy * cos + dx * ratio * sin - dy +
        reach * (Math.cos(time * speed * 0.9 + phaseB) + 0.5 * Math.sin(time * speed * 1.6 + phaseA));
      point.pulse = 1 + 0.22 * Math.sin(time * speed * 2 + phaseB);
    }
    this.signals.forEach((signal, index) => {
      signal.position += seconds * 0.9;
      if (signal.position > 1) this.signals[index] = this.newSignal(0.8);
    });
  }

  /** Prepara o retrato: um conjunto de pontos com as cores e a luz da foto, dentro de `box`. */
  showPortrait(image: HTMLImageElement, box: Box) {
    const random = seededRandom(23);
    const { width, height } = this;
    const step = Math.max(5, Math.sqrt((box.width * box.height * 0.62) / (width < NARROW ? 950 : 1500)));
    const columns = Math.floor(box.width / step) * 2;
    const rows = Math.floor(box.height / step) * 2;
    if (!columns || !rows) return null;

    const sheet = document.createElement("canvas");
    sheet.width = columns;
    sheet.height = rows;
    const context = sheet.getContext("2d");
    if (!context) return null;
    context.imageSmoothingQuality = "high";
    context.drawImage(image, 0, 0, columns, rows);
    const { data } = context.getImageData(0, 0, columns, rows);

    const face = { x: box.width * 0.48, y: box.height * 0.2 };
    const centerX = box.x + box.width / 2;
    const centerY = box.y + box.height * 0.52;
    const all: FigurePoint[] = [];
    for (let row = 0; row < rows; row++) {
      for (let column = 0; column < columns; column++) {
        const offset = (row * columns + column) * 4;
        // O rosto usa a malha inteira; o resto, um ponto a cada quatro.
        const head = row < rows * 0.27;
        if (data[offset + 3] < 150 || (!head && (column % 2 || row % 2))) continue;
        const middle = head ? 0.5 : 1;
        const x = box.x + ((column + middle) * box.width) / columns;
        const y = box.y + ((row + middle) * box.height) / rows;
        const [red, green, blue] = data.subarray(offset, offset + 3);
        const light = (red * 0.3 + green * 0.59 + blue * 0.11) / 255;
        const bright = head || light > 0.4;
        let nearest = 0;
        let shortest = Infinity;
        topics.forEach((topic, index) => {
          const distance = Math.hypot(topic.x * width - x, topic.y * height - y);
          if (distance < shortest) {
            shortest = distance;
            nearest = index;
          }
        });
        const lighten = (channel: number) => Math.min(255, Math.floor(channel * 1.12 + 22));
        all.push({
          x,
          y,
          order: random(),
          bright,
          color: bright ? `rgb(${lighten(red)},${lighten(green)},${lighten(blue)})` : topics[nearest].tone,
          radius: step * middle * (bright ? 0.3 + 0.22 * light : 0.13 + 0.25 * clamp((light - 0.07) / 0.13)),
          fromFace: Math.hypot(x - box.x - face.x, y - box.y - face.y),
          angle: Math.atan2(y - centerY, x - centerX),
          distance: Math.hypot(x - centerX, y - centerY),
          twist: 1 + random() * 0.9,
          throwOut: ((150 + random() * 330) * width) / 618,
        });
      }
    }
    const dark = all.filter((point) => !point.bright);
    if (!dark.length) return null;

    // Cada ponto da nuvem sai de um ponto escuro do retrato, de preferência perto do seu assunto.
    const used = new Set<FigurePoint>();
    const travellers = this.points.map((point) => {
      let chosen: FigurePoint | undefined;
      let shortest = Infinity;
      for (let attempt = 0; attempt < 16; attempt++) {
        const candidate = dark[Math.floor(random() * dark.length)];
        if (used.has(candidate)) continue;
        const distance = Math.hypot(candidate.x - point.centerX, candidate.y - point.centerY);
        if (distance < shortest) {
          shortest = distance;
          chosen = candidate;
        }
      }
      chosen ??= dark.find((candidate) => !used.has(candidate)) ?? dark[0];
      used.add(chosen);
      return chosen;
    });

    this.assembly = this.spread = 0;
    this.figure = {
      bottom: box.y + box.height,
      centerX,
      centerY,
      farthest: Math.max(...all.map((point) => point.fromFace)),
      travellers,
      fading: all.filter((point) => !used.has(point)),
    };
    return face;
  }

  endPortrait() {
    this.figure = null;
    this.draw();
  }

  /** Raio, a partir do rosto, em que a foto já está acesa. */
  get litRadius() {
    return this.figure ? this.spread * this.figure.farthest * 1.85 : 0;
  }

  /** Lugar de um ponto do retrato enquanto ele chega girando. */
  private placeInFigure(figure: Figure, point: FigurePoint): [x: number, y: number, alpha: number] {
    const arrival = easeOut(clamp(this.assembly * 1.6 - point.order * 0.6));
    const angle = point.angle + (1 - arrival) * point.twist;
    const distance = point.distance + (1 - arrival) * point.throwOut;
    const y = Math.sin(angle) * distance;
    return [
      figure.centerX + Math.cos(angle) * distance,
      figure.centerY + y,
      clamp(arrival * 1.5) * clamp((figure.bottom - figure.centerY - y) / 14 + 1),
    ];
  }

  private place(point: TopicPoint, index: number): Placed {
    const [baseX, baseY, arrival] = this.positionOf(point);
    const x = baseX + point.driftX;
    const y = baseY + point.driftY - this.lift * (0.3 + point.order) * this.height * 0.5;
    const alpha = arrival * (1 - this.lift * 0.8) * clamp((x + 52) / 52);
    const figure = this.figure;
    if (!figure) return [x, y, alpha, 1, point.size / 2];

    const from = figure.travellers[index];
    const reached = clamp((this.litRadius - from.fromFace) / (figure.farthest * 0.85));
    const travel = reached * reached * (3 - 2 * reached);
    const [startX, startY, startAlpha] = this.placeInFigure(figure, from);
    const bow = Math.sin(travel * Math.PI) * 26 * (index % 2 ? 1 : -1);
    return [
      mix(startX, x, travel) + bow,
      mix(startY, y, travel) - Math.abs(bow),
      mix(startAlpha, alpha, travel),
      travel ** 5,
      mix(from.radius, point.size / 2, travel),
    ];
  }

  protected paint(context: CanvasRenderingContext2D) {
    const placed = this.points.map((point, index) => this.place(point, index));
    const { heat } = this;
    const chosen = this.highlight?.topics;
    const isChosen = (point: TopicPoint) => chosen?.has(topics[point.topic].id) ?? false;

    this.paintFading(context);

    context.lineWidth = 1;
    for (const [a, b] of this.links) {
      const point = this.points[a];
      const strength = isChosen(point) ? 0.22 + 0.4 * heat : 0.22 * (1 - heat * 0.6);
      context.globalAlpha = Math.min(placed[a][2], placed[b][2]) * placed[a][3] * placed[b][3] * strength;
      context.strokeStyle = colorOf(point.color);
      line(context, placed[a][0], placed[a][1], placed[b][0], placed[b][1]);
    }

    this.paintQuestion(context, placed, isChosen);
    this.paintPointer(context, placed);

    this.points.forEach((point, index) => {
      const on = isChosen(point);
      const [x, y, alpha, , radius] = placed[index];
      context.globalAlpha = alpha * (chosen ? (on ? 1 : 1 - 0.65 * heat) : 0.92);
      context.fillStyle = colorOf(point.color);
      dot(context, x, y, radius * point.pulse * (on ? 1 + 0.7 * heat : 1));
    });

    if (!this.figure) this.paintSignals(context, placed, isChosen);
  }

  /** Pontos do retrato que só somem quando a foto acende por cima deles. */
  private paintFading(context: CanvasRenderingContext2D) {
    const figure = this.figure;
    if (!figure) return;
    for (const point of figure.fading) {
      const gone = clamp((this.litRadius - point.fromFace) / 80);
      if (gone >= 1) continue;
      const [x, y, alpha] = this.placeInFigure(figure, point);
      context.globalAlpha = alpha * (1 - gone) * (1 - this.lift);
      context.fillStyle = colorOf(point.color);
      dot(context, x, y, point.radius);
    }
  }

  /** A pergunta vira um ponto e se liga aos assuntos que ela cita. */
  private paintQuestion(context: CanvasRenderingContext2D, placed: Placed[], isChosen: (point: TopicPoint) => boolean) {
    const { highlight, heat } = this;
    if (!highlight || heat <= 0.01) return;
    const [fromX, fromY] = highlight.origin();
    let count = 0;
    context.strokeStyle = colorOf("ink");
    this.points.forEach((point, index) => {
      if (!isChosen(point) || index % 6) return;
      const reach = clamp(heat * 1.6 - (count++ % 8) * 0.08);
      context.globalAlpha = 0.5 * reach;
      line(context, fromX, fromY, mix(fromX, placed[index][0], reach), mix(fromY, placed[index][1], reach));
    });
    context.globalAlpha = heat;
    context.fillStyle = colorOf("ink");
    dot(context, fromX, fromY, 5);
  }

  private paintPointer(context: CanvasRenderingContext2D, placed: Placed[]) {
    const { pointer } = this;
    if (!pointer) return;
    context.strokeStyle = colorOf("ink");
    for (const [x, y, alpha] of placed) {
      const distance = Math.hypot(x - pointer.x, y - pointer.y);
      if (distance >= 110) continue;
      context.globalAlpha = 0.4 * (1 - distance / 110) * alpha;
      line(context, pointer.x, pointer.y, x, y);
    }
  }

  private paintSignals(context: CanvasRenderingContext2D, placed: Placed[], isChosen: (point: TopicPoint) => boolean) {
    for (const { link, position } of this.signals) {
      if (position < 0 || position > 1 || !this.links[link]) continue;
      const [a, b] = this.links[link];
      const point = this.points[a];
      const x = mix(placed[a][0], placed[b][0], position);
      const y = mix(placed[a][1], placed[b][1], position);
      const strength =
        Math.sin(position * Math.PI) * placed[a][2] * (this.highlight && !isChosen(point) ? 1 - 0.8 * this.heat : 1);
      context.fillStyle = colorOf(point.color);
      context.globalAlpha = 0.1 * strength;
      dot(context, x, y, 9);
      context.globalAlpha = 0.2 * strength;
      dot(context, x, y, 5.5);
      context.fillStyle = colorOf("ink");
      context.globalAlpha = strength;
      dot(context, x, y, 2.1);
    }
  }

  /** Retângulo do desenho na janela, para converter posições da tela. */
  toLocal(clientX: number, clientY: number): [x: number, y: number] {
    const box = this.canvas.getBoundingClientRect();
    return [clientX - box.left - BLEED, clientY - box.top - BLEED];
  }

  /** Saída da pergunta feita na caixa da abertura, que fica ao lado ou abaixo da nuvem. */
  besideForm(): [x: number, y: number] {
    return [this.width < NARROW ? this.width * 0.5 : -10, this.height * 0.98];
  }
}
