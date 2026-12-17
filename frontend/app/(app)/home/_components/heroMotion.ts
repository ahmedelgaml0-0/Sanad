// The home hero's motion, as data: which layer moves, around which point, and how.
// Every number is in the pixels of the 2400×800 artwork the layers were cut from, so they survive any screen size.

export const FRAME = { w: 2400, h: 800 };
export const DURATION_S = 15;
// 20 poses a second: the slowest wave is 2.5s long, so straight lines between poses read as a smooth curve.
const STEPS_PER_S = 20;

export type LayerKey = "sun" | "birds" | "women" | "flowers-left" | "flowers-right" | "branch";

type Pose = { transform?: string; opacity?: number; filter?: string };

type LayerMotion = {
  key: LayerKey;
  // Where the cropped layer sits in the artwork: x, y, width, height.
  box: [number, number, number, number];
  // The point it moves around (a flower's root, the women's seat), in artwork pixels.
  pivot?: [number, number];
  pose: (s: number) => Pose;
};

const TAU = 2 * Math.PI;
const wave = (s: number, period: number, phase = 0) => Math.sin((TAU * s) / period + phase);
// Smoothstep: starts and ends gently instead of snapping.
const ease = (t: number) => {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
};
// Motion grows in over ~1s and dies away over the last 2s, so the scene settles back to the still exactly.
const envelope = (s: number) => ease(s / 0.9) * ease((DURATION_S - s) / 2.1);

const BIRDS_BOX: LayerMotion["box"] = [1522, 122, 155, 102];

export const LAYERS: LayerMotion[] = [
  {
    key: "sun",
    box: [1267, 152, 245, 185],
    pose: (s) => {
      const glow = envelope(s) * (0.5 - 0.5 * Math.cos((TAU * s) / 6));
      return {
        opacity: 1 - 0.18 * glow,
        filter: `brightness(${1 + 0.068 * glow}) saturate(${1 + 0.21 * wave(s, 6) * envelope(s)})`,
      };
    },
  },
  {
    key: "birds",
    box: BIRDS_BOX,
    // They drift up and away and are gone by ~13s: the one change the still doesn't have.
    // The preview moved them in % of the artwork; translate % is relative to the layer, so rescale to its box.
    pose: (s) => {
      const x = (-0.68 * s * FRAME.w) / BIRDS_BOX[2];
      const y = ((-0.34 * s - 0.45 * wave(s, 8)) * FRAME.h) / BIRDS_BOX[3];
      return { transform: `translate(${x}%, ${y}%)`, opacity: 1 - ease((s - 8.2) / 5.1) };
    },
  },
  {
    key: "women",
    box: [1492, 185, 691, 468],
    pivot: [1838, 622],
    // Breathing: half a percent taller and back, from where they sit.
    pose: (s) => ({ transform: `scaleY(${1 + 0.0056 * envelope(s) * (0.5 - 0.5 * Math.cos((TAU * s) / 5.7))})` }),
  },
  {
    key: "flowers-left",
    box: [993, 480, 797, 269],
    pivot: [1392, 688],
    // Two waves at once (a slow sway and a faster flutter) so the wind never looks like a metronome.
    pose: (s) => ({ transform: `skewX(${(1.68 * wave(s, 5) + 0.23 * wave(s, 2.5, 0.1)) * envelope(s)}deg)` }),
  },
  {
    key: "flowers-right",
    box: [1749, 304, 648, 438],
    pivot: [2160, 680],
    pose: (s) => ({ transform: `skewX(${(1.31 * wave(s, 5.2, -1.07) + 0.15 * wave(s, 2.6)) * envelope(s)}deg)` }),
  },
  {
    key: "branch",
    box: [1956, 34, 444, 335],
    pivot: [2400, 364],
    pose: (s) => ({ transform: `rotate(${1.15 * wave(s, 7, -0.2) * envelope(s)}deg)` }),
  },
];

// The whole 15s as keyframes, handed to the browser once (Web Animations API).
// It then runs on the compositor: smooth even while React is busy, and no JavaScript runs per frame.
export function keyframesFor(layer: LayerMotion): Keyframe[] {
  const steps = DURATION_S * STEPS_PER_S;
  return Array.from({ length: steps + 1 }, (_, i) => layer.pose(i / STEPS_PER_S));
}

// The pivot as a transform-origin inside the cropped layer: it may land outside the box, which CSS allows.
export function originFor({ box, pivot }: LayerMotion): string | undefined {
  if (!pivot) return undefined;
  return `${((pivot[0] - box[0]) / box[2]) * 100}% ${((pivot[1] - box[1]) / box[3]) * 100}%`;
}

// Position and size as percentages of the artwork, so every layer lines up at any width.
export function placementFor({ box }: LayerMotion) {
  return {
    left: `${(box[0] / FRAME.w) * 100}%`,
    top: `${(box[1] / FRAME.h) * 100}%`,
    width: `${(box[2] / FRAME.w) * 100}%`,
    height: `${(box[3] / FRAME.h) * 100}%`,
  };
}
