// Revelação circular compartilhada pela troca de tema e de idioma: a página nova
// se expande em círculo a partir do botão acionado (keyframes theme-reveal em global.css).
// Sem View Transitions, sem origem ou com movimento reduzido, a troca é imediata.

export type RevealOrigin = { x: number; y: number };

let current: ViewTransition | null = null;
const activeFlags = new Set<string>();

export function originOf(element: Element): RevealOrigin {
  const box = element.getBoundingClientRect();
  return { x: box.left + box.width / 2, y: box.top + box.height / 2 };
}

type RevealOptions = {
  /** data-attribute no <html> mantido enquanto houver qualquer transição em curso. */
  flag?: string;
  /** Estilo da revelação (html[data-vt]); vale só para esta transição. Sem ele, usa o do tema. */
  variant?: string;
};

/** Executa `update` dentro de uma revelação circular. */
export function circularReveal(update: () => void, origin?: RevealOrigin, { flag, variant }: RevealOptions = {}) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!origin || reduceMotion || typeof document.startViewTransition !== "function") {
    update();
    return;
  }

  const root = document.documentElement;
  const radius = Math.hypot(
    Math.max(origin.x, window.innerWidth - origin.x),
    Math.max(origin.y, window.innerHeight - origin.y),
  );
  root.style.setProperty("--theme-x", origin.x + "px");
  root.style.setProperty("--theme-y", origin.y + "px");
  root.style.setProperty("--theme-r", Math.ceil(radius) + "px");
  if (flag) {
    activeFlags.add(flag);
    root.dataset[flag] = "";
  }
  if (variant) root.dataset.vt = variant;
  else delete root.dataset.vt;

  // Uma nova troca pula a anterior (o navegador ainda aplica a atualização dela);
  // só a transição mais recente limpa os marcadores ao terminar.
  const transition = document.startViewTransition(update);
  current = transition;
  transition.ready.catch(() => {});
  transition.finished
    .catch(() => {})
    .finally(() => {
      if (current !== transition) return;
      current = null;
      delete root.dataset.vt;
      activeFlags.forEach((name) => delete root.dataset[name]);
      activeFlags.clear();
    });
}
