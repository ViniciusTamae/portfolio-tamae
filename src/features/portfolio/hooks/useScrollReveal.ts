import { useEffect } from "react";

// Blocos que aparecem aos poucos ao rolar. O topo fica de fora: ele já tem
// a própria entrada ao carregar.
const REVEAL_SELECTORS = [
  "main > section:not(.hero) .section-title",
  ".section-intro",
  ".timeline-legend",
  ".about-text > p",
  ".about-highlights > div",
  ".projects-subtitle",
  ".featured-card",
  ".projects-github",
  ".timeline-item",
  ".skills-group",
  ".hackathon-copy",
  ".hackathon-gallery > *",
  ".contact-panel > *",
].join(", ");

const STAGGER_MS = 90;
const MAX_STAGGER_STEPS = 4;

/**
 * Marca os blocos com data-reveal e os revela quando entram na tela.
 * Sem IntersectionObserver ou com movimento reduzido, nada é escondido.
 */
export function useScrollReveal() {
  useEffect(() => {
    const main = document.getElementById("main-content");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!main || typeof IntersectionObserver === "undefined" || reduceMotion.matches) return;

    const root = document.documentElement;
    root.classList.add("reveal-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        // Escalona só o que entra junto na tela, na ordem do documento.
        const visible = entries.filter((entry) => entry.isIntersecting).map((entry) => entry.target as HTMLElement);
        visible.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
        visible.forEach((element, index) => {
          element.style.setProperty("--reveal-delay", Math.min(index, MAX_STAGGER_STEPS) * STAGGER_MS + "ms");
          element.dataset.reveal = "shown";
          observer.unobserve(element);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    function register() {
      main!.querySelectorAll<HTMLElement>(REVEAL_SELECTORS).forEach((element) => {
        // "pending" é observado de novo: o StrictMode desmonta e remonta o efeito.
        if (element.dataset.reveal === "shown") return;
        element.dataset.reveal = "pending";
        observer.observe(element);
      });
    }

    register();
    // Repositórios chegam depois (API do GitHub) e a troca de idioma remonta alguns blocos.
    const mutations = new MutationObserver(register);
    mutations.observe(main, { childList: true, subtree: true });

    // Se o usuário ativar movimento reduzido com a página aberta, mostra tudo.
    function showAll() {
      if (!reduceMotion.matches) return;
      root.classList.remove("reveal-ready");
      observer.disconnect();
      mutations.disconnect();
    }
    reduceMotion.addEventListener("change", showAll);

    return () => {
      observer.disconnect();
      mutations.disconnect();
      reduceMotion.removeEventListener("change", showAll);
      root.classList.remove("reveal-ready");
    };
  }, []);
}
