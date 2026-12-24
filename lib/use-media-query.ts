import { useCallback, useSyncExternalStore } from "react";

/** Whether a media query matches. Always false on the server and while hydrating. */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    [query],
  );
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
}

/**
 * Room to hold a section still while the page scrolls, on a screen where
 * motion is welcome. Repeated in app/globals.css (.walk and .process).
 */
export const PINNABLE = "(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)";
