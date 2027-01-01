import type { StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { ease, type Box, type Pose } from "@/components/motion/scene";

// A circle's character acting out its condition once, in about three seconds.
// Every story starts and ends exactly on the still picture, so swapping between them can't be seen.
// Numbers are pixels of the 640 × 640 artwork; s is seconds since the start.
export type StoryLayer = {
  key: string;
  box: Box;
  pivot?: [x: number, y: number];
  src?: StaticImageData;
  draw?: ReactNode;
  // No pose: the part of the plant that stays put.
  pose?: (s: number) => Pose;
};
export type Story = { durationS: number; layers: StoryLayer[] };

export const FRAME = { w: 640, h: 640 };

// The value at s, moving gently from one [second, value] to the next.
export function at(s: number, keys: [second: number, value: number][]): number {
  if (s <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [start, from] = keys[i - 1];
    const [end, to] = keys[i];
    if (s <= end) return from + (to - from) * ease((s - start) / (end - start));
  }
  return keys[keys.length - 1][1];
}

// Walks along a line of points at a steady speed: t 0 → 1 gives the place and the direction it's heading.
export function along(points: [x: number, y: number][]) {
  const lengths = points.slice(1).map(([x, y], i) => Math.hypot(x - points[i][0], y - points[i][1]));
  const total = lengths.reduce((sum, length) => sum + length, 0);

  const placeAt = (distance: number) => {
    let left = Math.min(total, Math.max(0, distance));
    let i = 0;
    while (i < lengths.length - 1 && left > lengths[i]) left -= lengths[i++];
    const share = left / lengths[i];
    return [points[i][0] + (points[i + 1][0] - points[i][0]) * share, points[i][1] + (points[i + 1][1] - points[i][1]) * share];
  };

  return (t: number) => {
    const [x, y] = placeAt(t * total);
    // The direction is read a little behind and ahead, so it turns smoothly at the corners.
    const [x0, y0] = placeAt(t * total - 14);
    const [x1, y1] = placeAt(t * total + 14);
    return { x, y, deg: (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI };
  };
}
