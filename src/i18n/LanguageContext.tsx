import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { circularReveal, type RevealOrigin } from "../hooks/circularReveal";
import { holdReadingPosition } from "../hooks/readingPosition";
import { translations, type Lang, type Translations } from "./translations";

const STORAGE_KEY = "portfolio-lang";
const REVEAL_MS = 760;

type LanguageContextValue = {
  lang: Lang;
  /**
   * Troca o idioma sem perder o trecho que está sendo lido. Com `origin`, o conteúdo traduzido
   * se revela em círculo a partir dali. `afterUpdate` roda logo depois de a página mudar.
   */
  setLang: (lang: Lang, origin?: RevealOrigin, afterUpdate?: () => void) => void;
  t: Translations;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function getInitialLang(): Lang {
  if (typeof window === "undefined") return "pt";

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "pt" || stored === "en") return stored;
  } catch {
    // localStorage indisponível (modo privado etc.) — ignora e usa o padrão.
  }

  return "pt";
}

function applyDocumentLang(lang: Lang) {
  document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute("content", translations[lang].metaDescription);
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(getInitialLang);
  // Último idioma pedido; durante a transição ele pode estar à frente do estado.
  const targetRef = useRef<Lang>(lang);

  useEffect(() => {
    applyDocumentLang(lang);
  }, [lang]);

  function setLang(next: Lang, origin?: RevealOrigin, afterUpdate?: () => void) {
    // Já é (ou já vai ser) o idioma pedido: não reanima.
    if (next === targetRef.current) return;
    targetRef.current = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Sem storage disponível — a escolha só vale pra sessão atual.
    }

    // Aplica sempre a escolha mais recente, mesmo vindo de uma transição já pulada.
    circularReveal(() => {
      const latest = targetRef.current;
      const returnToReading = holdReadingPosition();
      flushSync(() => setLangState(latest));
      applyDocumentLang(latest);
      afterUpdate?.();
      returnToReading();
    }, origin, REVEAL_MS);
  }

  const value = useMemo<LanguageContextValue>(
    () => ({ lang, setLang, t: translations[lang] }),
    [lang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage precisa ser usado dentro de <LanguageProvider>");
  }
  return ctx;
}
