import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { circularReveal, type RevealOrigin } from "./circularReveal";

export type Theme = "light" | "dark";

// Mesma chave usada pelo script inline em index.html, que aplica o tema antes da pintura.
const STORAGE_KEY = "portfolio-theme";
const systemDark = () => window.matchMedia("(prefers-color-scheme: dark)");

function readStored(): Theme | null {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === "light" || stored === "dark" ? stored : null;
  } catch {
    return null;
  }
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
}

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(() => {
    if (typeof window === "undefined") return "light";
    return readStored() ?? (systemDark().matches ? "dark" : "light");
  });
  // Última escolha pedida (pode estar à frente do estado durante a transição),
  // para cliques rápidos alternarem a partir dela.
  const targetRef = useRef<Theme>(theme);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  // Sem escolha salva, acompanha mudanças do tema do sistema.
  useEffect(() => {
    const media = systemDark();
    function followSystem(event: MediaQueryListEvent) {
      if (readStored()) return;
      targetRef.current = event.matches ? "dark" : "light";
      setThemeState(targetRef.current);
    }
    media.addEventListener("change", followSystem);
    return () => media.removeEventListener("change", followSystem);
  }, []);

  /** Troca o tema; com `origin`, a nova paleta se expande em círculo a partir dali. */
  function toggleTheme(origin?: RevealOrigin) {
    const next: Theme = targetRef.current === "dark" ? "light" : "dark";
    targetRef.current = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Sem storage: a escolha vale só para esta sessão.
    }

    // Aplica sempre a escolha mais recente, mesmo vindo de uma transição já pulada.
    const apply = () => {
      const latest = targetRef.current;
      flushSync(() => setThemeState(latest));
      applyTheme(latest);
    };
    circularReveal(apply, origin, { flag: "themeSwitching" });
  }

  return { theme, toggleTheme };
}
