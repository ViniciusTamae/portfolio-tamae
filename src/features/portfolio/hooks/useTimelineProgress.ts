import { useEffect, type RefObject } from "react";

// Preenche a linha da timeline conforme a rolagem e marca os itens já
// alcançados. Escreve direto no DOM (variável CSS + data-reached) para não
// renderizar a lista a cada quadro. Com movimento reduzido, mostra tudo pronto.
export function useTimelineProgress(ref: RefObject<HTMLElement>) {
  useEffect(() => {
    const list = ref.current;
    if (!list) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let frame = 0;
    function update() {
      frame = 0;
      const items = list!.querySelectorAll<HTMLElement>(".timeline-item");
      if (reduceMotion.matches) {
        list!.style.setProperty("--timeline-progress", "1");
        items.forEach((item) => item.setAttribute("data-reached", ""));
        return;
      }
      const line = window.innerHeight * 0.62;
      const box = list!.getBoundingClientRect();
      const progress = Math.min(Math.max((line - box.top) / box.height, 0), 1);
      list!.style.setProperty("--timeline-progress", progress.toFixed(4));
      items.forEach((item) => {
        const reached = item.getBoundingClientRect().top + 24 <= line;
        item.toggleAttribute("data-reached", reached);
      });
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    list.setAttribute("data-tracking", "");
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduceMotion.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduceMotion.removeEventListener("change", schedule);
      list.removeAttribute("data-tracking");
    };
  }, [ref]);
}
