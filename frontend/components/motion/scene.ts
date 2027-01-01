import type { StaticImageData } from "next/image";
import type { ReactNode } from "react";

// A scene is a painting split into layers, plus how each layer moves.
// Every number is in the pixels of the original artwork, so it holds at any screen size.

export type Box = [x: number, y: number, w: number, h: number];
export type Pose = { transform?: string; opacity?: number; filter?: string; clipPath?: string };

type LayerBase = {
  key: string;
  // Where the cropped layer sits in the artwork.
  box: Box;
  // The point it moves around (a stem's root, a curtain rod), in artwork pixels.
  pivot?: [x: number, y: number];
  // s: seconds since the start. fade: 0 → 1 → 0 over the run, so motion grows in and settles back to the still.
  pose: (s: number, fade: number) => Pose;
  // Plays the first run only, while the rest of the scene loops (birds crossing every cycle would feel mechanical).
  once?: boolean;
};

// A painted layer, or something drawn in code (steam, pollen, light).
export type SceneLayer = LayerBase & ({ src: StaticImageData; draw?: never } | { draw: ReactNode; src?: never });

export type Scene = {
  frame: { w: number; h: number };
  // One cycle. Scenes loop while on screen; each cycle starts and ends on the still, so the seam is a soft lull.
  durationS: number;
  still: StaticImageData;
  // The painting without its moving parts. No plate: the still stays as the base and the layers sit on top.
  plate?: StaticImageData;
  layers: SceneLayer[];
  // Elements elsewhere on the page that move on this scene's clock (found by id; they set their own transform-origin).
  // They play, pause and loop with the layers, so the two can never drift out of step.
  linked?: { id: string; pose: SceneLayer["pose"] }[];
};

const TAU = 2 * Math.PI;
// 20 poses a second: the shortest wave is ~2.3s, so straight lines between poses read as a smooth curve.
const STEPS_PER_S = 20;

export const wave = (s: number, period: number, phase = 0) => Math.sin((TAU * s) / period + phase);
// 0 → 1 → 0 once per period, starting at rest: breathing, glowing.
export const breath = (s: number, period: number) => 0.5 - 0.5 * Math.cos((TAU * s) / period);
// Smoothstep: starts and ends gently instead of snapping.
export const ease = (t: number) => {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
};
// Where we are in a repeating cycle (steam, pollen), 0 → 1.
export const cycle = (s: number, period: number, phase = 0) => (((s + phase) / period) % 1 + 1) % 1;
// Rises and falls once over a cycle: things appear, then fade before they jump back to the start.
export const bell = (t: number) => Math.sin(Math.PI * t);

// translate % is relative to the layer's own box, so moves in artwork pixels are rescaled to it.
export const shift = (dx: number, dy: number, box: Box) => `translate(${(dx / box[2]) * 100}%, ${(dy / box[3]) * 100}%)`;

const envelope = (s: number, duration: number) => ease(s / 0.9) * ease((duration - s) / 2.1);

// The whole run as keyframes, handed to the browser once (Web Animations API).
// It then runs on the compositor: smooth while React is busy, and no JavaScript per frame.
export function keyframesFor({ pose }: Pick<SceneLayer, "pose">, durationS: number, stepsPerS = STEPS_PER_S): Keyframe[] {
  const steps = Math.round(durationS * stepsPerS);
  return Array.from({ length: steps + 1 }, (_, i) => {
    const s = i / stepsPerS;
    return pose(s, envelope(s, durationS));
  });
}

// The pivot as a transform-origin inside the cropped layer: it may land outside the box, which CSS allows.
export function originFor({ box, pivot }: Pick<SceneLayer, "box" | "pivot">): string | undefined {
  if (!pivot) return undefined;
  return `${((pivot[0] - box[0]) / box[2]) * 100}% ${((pivot[1] - box[1]) / box[3]) * 100}%`;
}

export function placementFor({ box }: Pick<SceneLayer, "box">, frame: Scene["frame"]) {
  return {
    left: `${(box[0] / frame.w) * 100}%`,
    top: `${(box[1] / frame.h) * 100}%`,
    width: `${(box[2] / frame.w) * 100}%`,
    height: `${(box[3] / frame.h) * 100}%`,
  };
}

// A layer is drawn at its share of the frame's width, so the image optimiser can send it that small.
// "(min-width: 768px) 60vw, 100vw" → "(min-width: 768px) calc(60vw * 0.35), calc(100vw * 0.35)"
export function layerSizes(frameSizes: string, { box }: Pick<SceneLayer, "box">, frame: Scene["frame"]) {
  const share = (box[2] / frame.w).toFixed(3);
  return frameSizes
    .split(",")
    .map((part) => part.trim().replace(/(\S+)$/, (length) => `calc(${length} * ${share})`))
    .join(", ");
}
