import { wave } from "@/components/motion/scene";

// The page's meadow strip (auth layout) sways on the painting's clock; the scene finds it by this id.
export const MEADOW_ID = "auth-meadow";

// A gust builds over `rise` seconds, holds a moment and eases off slowly, with no spring-back:
// air damps grass, so it never snaps (the fastest lean is ~2°/s, close to the calm sway).
const gust = (s: number, at: number, rise: number) => {
  const x = (s - at) / rise;
  return x <= 0 ? 0 : x * x * Math.exp(2 * (1 - x));
};

// How far the grass tips bend right, in degrees: two gusts from the left per cycle (the second softer, so they
// don't feel copied), a light tremble while each one blows, and a small sway that fades in and out with the cycle.
// One wind for every piece of the meadow, so the grass around the friends and the strip below move as one.
export const meadowLean = (s: number) => {
  const gusts = 2.2 * gust(s, 2, 2) + 1.7 * gust(s, 8.4, 1.8);
  const calm = Math.sin((Math.PI * s) / 15) ** 2;
  return gusts + 0.08 * gusts * wave(s, 1.4) + 0.5 * calm * wave(s, 5);
};
