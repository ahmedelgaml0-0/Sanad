import { useSyncExternalStore } from "react";

const REDUCE = "(prefers-reduced-motion: reduce)";
const subscribe = (onChange: () => void) => {
  const media = matchMedia(REDUCE);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};
// Reduced motion or Save-Data: the still only, and the layers are never downloaded.
const motionAllowed = () => !matchMedia(REDUCE).matches && !(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;

// The server can't know the setting, so it renders the still; the browser adds motion if allowed.
export const useMotionAllowed = () => useSyncExternalStore(subscribe, motionAllowed, () => false);
