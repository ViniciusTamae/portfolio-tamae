import { useEffect, useState } from "react";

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

  function toggleTheme() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setThemeState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Sem storage: a escolha vale só para esta sessão.
    }
  }

  return { theme, toggleTheme };
}
