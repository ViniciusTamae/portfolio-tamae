import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useEffect, useLayoutEffect, type DependencyList, type RefObject } from "react";
import { useReducedMotion } from "../../../hooks/useMediaQuery";

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * Monta animações e desfaz tudo ao sair ou quando `deps` muda. Com movimento reduzido
 * nada é montado: o conteúdo já está no estado final no HTML e no CSS.
 */
export function useMotion(setup: () => void | (() => void), deps: DependencyList) {
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    if (reduced) return;
    const context = gsap.context(setup);
    return () => context.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, ...deps]);
}

/** Recalcula os pontos de rolagem quando o conteúdo muda de altura (idioma, detalhes, respostas). */
export function useScrollRefresh(content: RefObject<HTMLElement>) {
  useEffect(() => {
    if (!content.current) return;
    let height = 0;
    let frame = 0;
    const observer = new ResizeObserver(([entry]) => {
      const next = Math.round(entry.contentRect.height);
      if (next === height) return;
      height = next;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => ScrollTrigger.refresh(true));
    });
    observer.observe(content.current);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [content]);
}
