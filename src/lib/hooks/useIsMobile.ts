import { useSyncExternalStore } from "react";

const MOBILE_QUERY = "(max-width: 639px)";

const subscribe = (onChange: () => void) => {
  const mediaQuery = window.matchMedia(MOBILE_QUERY);
  mediaQuery.addEventListener("change", onChange);

  return () => mediaQuery.removeEventListener("change", onChange);
};

const getSnapshot = () => window.matchMedia(MOBILE_QUERY).matches;

/** Returns true while the viewport is below the app's 640px `sm` breakpoint. */
export const useIsMobile = () => useSyncExternalStore(subscribe, getSnapshot, () => false);
