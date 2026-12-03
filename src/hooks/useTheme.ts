import { useEffect, useState } from "react";
import { flushSync } from "react-dom";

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

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  // Sem escolha salva, acompanha mudanças do tema do sistema.
  useEffect(() => {
    const media = systemDark();
    function followSystem(event: MediaQueryListEvent) {
      if (!readStored()) setThemeState(event.matches ? "dark" : "light");
    }
    media.addEventListener("change", followSystem);
    return () => media.removeEventListener("change", followSystem);
  }, []);

  /** Troca o tema; com `origin`, a nova paleta se expande em círculo a partir dali. */
  function toggleTheme(origin?: { x: number; y: number }) {
    const next: Theme = theme === "dark" ? "light" : "dark";
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Sem storage: a escolha vale só para esta sessão.
    }

    const apply = () => {
      flushSync(() => setThemeState(next));
      applyTheme(next);
    };
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!origin || reduceMotion || typeof document.startViewTransition !== "function") {
      apply();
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
    root.dataset.themeSwitching = "";
    const transition = document.startViewTransition(apply);
    transition.finished.finally(() => delete root.dataset.themeSwitching);
  }

  return { theme, toggleTheme };
}
