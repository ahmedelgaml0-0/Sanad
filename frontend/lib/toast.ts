// A tiny store for "something happened" messages. The component that triggers a toast often disappears right
// after (the Join button becomes "Joined"), so the message can't live in its state; <Toaster /> in the shell shows it.
type Toast = { id: number; message: string };

let current: Toast | null = null;
let nextId = 1;
const listeners = new Set<() => void>();

export function showToast(message: string) {
  current = { id: nextId++, message };
  listeners.forEach((listener) => listener());
}

export function dismissToast(id: number) {
  if (current?.id !== id) return;
  current = null;
  listeners.forEach((listener) => listener());
}

export function subscribeToasts(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export const currentToast = () => current;
