import gsap from "gsap";
import { useLayoutEffect, useRef, type RefObject } from "react";

const GAP = 16;

/** Onde a página precisa parar para o bloco caber entre o cabeçalho e o fim da tela. */
function restingPlace(block: HTMLElement) {
  const { top, bottom, height } = block.getBoundingClientRect();
  // O scroll-padding da página já desconta o cabeçalho.
  const first = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || GAP;
  const last = window.innerHeight - GAP;
  if (top >= first && bottom <= last) return window.scrollY;
  const fromTop = top < first || height > last - first;
  return window.scrollY + (fromTop ? top - first : bottom - last);
}

/**
 * Rola o mínimo para a resposta da abertura aparecer, ao perguntar e de novo quando ela chega.
 * Se a pessoa rolar a página ou seguir um link no meio disso, ela fica onde escolheu.
 */
export function useAnswerInView(exchange: { reply: string | null } | null, blockRef: RefObject<HTMLElement>) {
  // Onde este código deixou a página: se ela não está mais ali, outra coisa a moveu.
  const left = useRef(0);

  useLayoutEffect(() => {
    if (!exchange || !blockRef.current) return;
    const movedByOther = () => Math.abs(window.scrollY - left.current) > 1;
    if (exchange.reply !== null && movedByOther()) return;

    left.current = window.scrollY;
    const position = { top: window.scrollY };
    const place = restingPlace(blockRef.current);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Quadro a quadro: a rolagem suave do navegador é cortada quando o ScrollTrigger recalcula as posições.
    const scroll = gsap.to(position, {
      top: place,
      duration: reduced || place === position.top ? 0 : 0.5,
      ease: "power2.out",
      onUpdate() {
        if (movedByOther()) {
          scroll.kill();
          return;
        }
        window.scrollTo({ top: position.top, behavior: "instant" });
        left.current = window.scrollY;
      },
    });
    return () => {
      scroll.kill();
    };
  }, [exchange, blockRef]);
}
