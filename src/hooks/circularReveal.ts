// Revelação circular compartilhada pela troca de tema e de idioma: a página nova
// se abre em círculo a partir do botão acionado (keyframes switch-open em global.css).
// Sem View Transitions, sem origem ou com movimento reduzido, a troca é imediata.

export type RevealOrigin = { x: number; y: number };

let current: ViewTransition | null = null;

export function originOf(element: Element): RevealOrigin {
  const box = element.getBoundingClientRect();
  return { x: box.left + box.width / 2, y: box.top + box.height / 2 };
}

/** Executa `update` dentro de uma revelação circular de `duration` ms. */
export function circularReveal(update: () => void, origin: RevealOrigin | undefined, duration: number) {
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
  root.style.setProperty("--switch-x", origin.x + "px");
  root.style.setProperty("--switch-y", origin.y + "px");
  root.style.setProperty("--switch-r", Math.ceil(radius) + "px");
  root.style.setProperty("--switch-time", duration + "ms");
  root.classList.add("is-switching");

  // Uma nova troca pula a anterior (o navegador ainda aplica a atualização dela);
  // só a transição mais recente limpa o marcador ao terminar.
  const transition = document.startViewTransition(update);
  current = transition;
  transition.ready.catch(() => {});
  transition.finished
    .catch(() => {})
    .finally(() => {
      if (current !== transition) return;
      current = null;
      root.classList.remove("is-switching");
    });
}
