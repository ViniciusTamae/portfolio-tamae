import gsap from "gsap";
import { useRef } from "react";
import { useMotion } from "../hooks/useMotion";

/** Título de seção que sobe de trás de uma linha quando entra na tela. */
export function SectionTitle({ children }: { children: string }) {
  const maskRef = useRef<HTMLSpanElement>(null);

  useMotion(() => {
    gsap.from(maskRef.current!.firstElementChild, {
      yPercent: 112,
      duration: 0.95,
      ease: "expo.out",
      scrollTrigger: { trigger: maskRef.current, start: "top 90%", once: true },
    });
  }, []);

  return (
    <h2>
      <span className="title-mask" ref={maskRef}>
        <span className="title-rise">{children}</span>
      </span>
    </h2>
  );
}
