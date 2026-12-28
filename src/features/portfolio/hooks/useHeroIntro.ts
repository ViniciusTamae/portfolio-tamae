import gsap from "gsap";
import { useLayoutEffect, type RefObject } from "react";
import { useDesktop, useReducedMotion } from "../../../hooks/useMediaQuery";
import { useLanguage } from "../../../i18n/LanguageContext";
import type { TopicCloudField } from "../points/TopicCloudField";
import { portraitImage } from "../portrait";

// A abertura toca uma vez por carregamento.
let played = false;

/**
 * Abertura: os pontos montam o retrato, a foto acende a partir do rosto e os pontos viram a
 * nuvem de assuntos. Qualquer mudança de tamanho ou idioma no meio leva direto ao fim.
 */
export function useHeroIntro(hero: RefObject<HTMLElement>, cloud: RefObject<TopicCloudField | null>) {
  const { lang } = useLanguage();
  const desktop = useDesktop();
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const root = hero.current;
    const field = cloud.current;
    const photo = root?.querySelector<HTMLImageElement>(".portrait img");
    if (played || reduced || !root || !field || !photo || window.scrollY >= 80 || !portraitImage.naturalWidth) return;

    const photoBox = photo.getBoundingClientRect();
    const [x, y] = field.toLocal(photoBox.left, photoBox.top);
    const face = field.showPortrait(portraitImage, { x, y, width: photoBox.width, height: photoBox.height });
    if (!face) return;

    const lightUp = () => {
      photo.style.setProperty("--reveal-radius", field.litRadius + "px");
      field.draw();
    };
    photo.style.setProperty("--face-x", face.x + "px");
    photo.style.setProperty("--face-y", face.y + "px");
    photo.classList.add("is-revealing");
    lightUp();

    let running = true;
    const finish = () => {
      if (!running) return;
      running = false;
      field.onResize = null;
      field.endPortrait();
      photo.classList.remove("is-revealing");
      photo.removeAttribute("style");
    };

    const context = gsap.context(() => {
      gsap.set(".topic-labels i", { transition: "none" });
      gsap
        .timeline({ onStart: () => void (played = true), onUpdate: lightUp, onComplete: finish })
        .to(field, { assembly: 1, duration: 1.25, ease: "none" }, 0)
        .to(field, { spread: 1, duration: 1.5, ease: "power1.in" }, 1.35)
        .fromTo(
          "h1",
          { fontStretch: "75%" },
          { fontStretch: "125%", duration: 1.15, ease: "expo.out", clearProps: "fontStretch" },
          0,
        )
        .from(
          ".hero-role, .hero-summary, .hero-text > .actions, .ask-box",
          { opacity: 0, y: 14, duration: 0.6, ease: "power2.out", stagger: 0.08, clearProps: "all" },
          0.25,
        )
        .from(
          ".topic-labels i",
          { opacity: 0, duration: 0.5, stagger: 0.06, clearProps: "opacity,transition" },
          2.15,
        );
    }, root);

    const stop = () => {
      if (running) context.revert();
      finish();
    };
    field.onResize = stop;
    return stop;
  }, [hero, cloud, lang, desktop, reduced]);
}
