import { useSyncExternalStore } from "react";

// One pause for the whole page: any scene's button stops every animation on it, including the CSS-only ones
// (leaves, meadow) that have no button of their own. Remembered for the visit, so pausing once is enough.
const KEY = "sanad:motion-paused";
const listeners = new Set<() => void>();

// Storage can be unavailable (private mode, blocked cookies): then the choice just lasts for this page.
function read() {
  try {
    return sessionStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
}

let paused = typeof window !== "undefined" && read();

// CSS animations can't see this store, so it's mirrored as an attribute on <html> for them (see globals.css).
function mirror() {
  document.documentElement.toggleAttribute("data-motion-paused", paused);
}

export function setMotionPaused(next: boolean) {
  paused = next;
  try {
    sessionStorage.setItem(KEY, next ? "1" : "0");
  } catch {}
  mirror();
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  mirror();
  return () => listeners.delete(listener);
}

export const getMotionPaused = () => paused;

// The server can't know, so it says "playing"; nothing moves before the browser takes over anyway.
export const useMotionPaused = () => useSyncExternalStore(subscribe, getMotionPaused, () => false);
