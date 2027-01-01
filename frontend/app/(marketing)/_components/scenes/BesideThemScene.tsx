"use client";

import { LayeredScene, type SceneProps } from "@/components/motion/LayeredScene";
import { bell, breath, cycle, shift, wave, type Box, type Scene, type SceneLayer } from "@/components/motion/scene";
import branchLeft from "@/public/images/landing/beside-them/branch-left.webp";
import branchRight from "@/public/images/landing/beside-them/branch-right.webp";
import curtain from "@/public/images/landing/beside-them/curtain.webp";
import daisy from "@/public/images/landing/beside-them/daisy.webp";
import frame from "@/public/images/landing/beside-them/frame.webp";
import plate from "@/public/images/landing/beside-them/plate.webp";
import still from "@/public/images/landing/beside-them/still.webp";
import tulip from "@/public/images/landing/beside-them/tulip.webp";

// Warm specks of dust drifting in the window light. Each fades before it jumps back to its start.
const mote = <div className="size-full rounded-full bg-[radial-gradient(circle,rgb(255_249_228/0.95)_0_30%,rgb(255_240_200/0.4)_55%,transparent_72%)]" />;

function dust(): SceneLayer[] {
  const specks: [number, number][] = [[880, 250], [930, 160], [990, 330], [1040, 210], [1100, 300], [1160, 180], [1220, 280], [1260, 130]];
  return specks.map(([x, y], i) => {
    const box: Box = [x - 7, y - 7, 14, 14];
    const period = 7 + (i % 3) * 1.1;
    return {
      key: `dust-${i}`,
      draw: mote,
      box,
      pose: (s: number, fade: number) => {
        const t = cycle(s, period, i * 1.3);
        return { transform: shift(18 * Math.sin(2 * Math.PI * t + i) - 10 * t, -55 * t, box), opacity: 0.95 * bell(t) * fade };
      },
    };
  });
}

// A daisy resting by a window while a tulip holds up a leaf to shade it (1400×700). Loops while on screen.
const scene: Scene = {
  frame: { w: 1400, h: 700 },
  durationS: 14,
  still,
  plate,
  layers: [
    {
      key: "branch-left",
      src: branchLeft,
      box: [755, 15, 333, 281],
      pivot: [1010, -40],
      pose: (s, fade) => ({ transform: `rotate(${(1.5 * wave(s, 6.6, 0.2) + 0.3 * wave(s, 2.9)) * fade}deg)` }),
    },
    {
      key: "branch-right",
      src: branchRight,
      box: [1142, 153, 147, 139],
      pivot: [1310, 150],
      pose: (s, fade) => ({ transform: `rotate(${(2.2 * wave(s, 5.8, 1.4) + 0.4 * wave(s, 2.6)) * fade}deg)` }),
    },
    // The window bars again, on top: the branches are outside, so they must pass behind them.
    { key: "frame", src: frame, box: [711, 0, 665, 354], pose: () => ({ transform: "none" }) },
    {
      key: "light",
      draw: <div className="size-full bg-[radial-gradient(ellipse_at_50%_45%,rgb(255_247_222/0.6),transparent_70%)]" />,
      box: [720, 0, 680, 360],
      pose: (s, fade) => ({ opacity: 0.8 * fade * breath(s, 7) }),
    },
    {
      key: "curtain",
      src: curtain,
      box: [20, 8, 414, 439],
      pivot: [300, 8],
      // Hangs from the rod: the top stays put, the hem drifts.
      pose: (s, fade) => ({ transform: `skewX(${1.7 * wave(s, 8, -0.8) * fade}deg)` }),
    },
    {
      key: "tulip",
      src: tulip,
      box: [331, 84, 525, 366],
      pivot: [721, 443],
      // Slow and small: it's holding the shade steady, not dancing.
      pose: (s, fade) => ({ transform: `rotate(${0.85 * wave(s, 7) * fade}deg)` }),
    },
    {
      key: "daisy",
      src: daisy,
      box: [338, 184, 256, 278],
      pivot: [473, 456],
      // Only breathing: it's the one that's resting.
      pose: (s, fade) => ({ transform: `rotate(${0.35 * wave(s, 7, -0.9) * fade}deg) scale(${1 + 0.004 * breath(s, 4.6) * fade}, ${1 + 0.014 * breath(s, 4.6) * fade})` }),
    },
    ...dust(),
  ],
};

export function BesideThemScene(props: SceneProps) {
  return <LayeredScene scene={scene} sizes="(min-width: 768px) 55vw, 100vw" controlClassName="bottom-[4%] end-[3%]" {...props} />;
}
