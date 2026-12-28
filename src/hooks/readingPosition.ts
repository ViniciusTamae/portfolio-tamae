// Blocos que servem de referência para "onde a pessoa estava lendo".
const BLOCKS = [
  "section",
  ".case",
  ".case-story",
  ".trace-step",
  ".cost",
  ".timeline-row",
  ".about-topics > *",
  ".skill-list > div",
  ".mini-flow",
  ".contact-links",
].join(",");

/**
 * Guarda o trecho que está sendo lido e devolve uma função que rola de volta até ele.
 * Serve para trocas que mudam a altura da página, como a de idioma.
 */
export function holdReadingPosition(): () => void {
  let block: Element | null = null;
  let offset = 0;
  for (const element of document.querySelectorAll(BLOCKS)) {
    const box = element.getBoundingClientRect();
    if (box.top >= window.innerHeight * 0.4) continue;
    block = element;
    offset = box.top / Math.max(1, box.height);
  }

  return () => {
    if (!block?.isConnected || window.scrollY === 0) return;
    const box = block.getBoundingClientRect();
    window.scrollTo({ top: box.top + window.scrollY - offset * box.height, behavior: "instant" });
  };
}
