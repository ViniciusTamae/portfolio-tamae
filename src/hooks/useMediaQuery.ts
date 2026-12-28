import { useCallback, useSyncExternalStore } from "react";

export function useMediaQuery(query: string) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    [query],
  );
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches);
}

/** A partir de 900 px a página usa duas colunas; o mesmo corte está no CSS. */
export const useDesktop = () => useMediaQuery("(min-width: 900px)");
export const useReducedMotion = () => useMediaQuery("(prefers-reduced-motion: reduce)");
