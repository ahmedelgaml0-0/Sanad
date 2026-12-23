"use client";

import { LayeredScene, type SceneProps } from "@/components/motion/LayeredScene";
import { breath, ease, shift, wave, type Box, type Scene } from "@/components/motion/scene";
import birds from "@/public/images/home/hero/birds.webp";
import branch from "@/public/images/home/hero/branch.webp";
import flowersLeft from "@/public/images/home/hero/flowers-left.webp";
import flowersRight from "@/public/images/home/hero/flowers-right.webp";
import plate from "@/public/images/home/hero/plate.webp";
import still from "@/public/images/home/hero/still.webp";
import sun from "@/public/images/home/hero/sun.webp";
import women from "@/public/images/home/hero/women.webp";

const BIRDS: Box = [1522, 122, 155, 102];

// Two friends at sunrise (2400×800). The birds drift off and are gone by ~13s, once: the one change the still doesn't have.
const scene: Scene = {
  frame: { w: 2400, h: 800 },
  durationS: 15,
  still,
  plate,
  layers: [
    {
      key: "sun",
      src: sun,
      box: [1267, 152, 245, 185],
      pose: (s, fade) => {
        const glow = fade * breath(s, 6);
        return { opacity: 1 - 0.18 * glow, filter: `brightness(${1 + 0.068 * glow}) saturate(${1 + 0.21 * wave(s, 6) * fade})` };
      },
    },
    {
      key: "birds",
      src: birds,
      box: BIRDS,
      // They fly off in the first cycle only, then the scene loops without them.
      once: true,
      pose: (s) => ({ transform: shift(-0.0068 * s * 2400, (-0.0034 * s - 0.0045 * wave(s, 8)) * 800, BIRDS), opacity: 1 - ease((s - 8.2) / 5.1) }),
    },
    {
      key: "women",
      src: women,
      box: [1492, 185, 691, 468],
      pivot: [1838, 622],
      // Breathing: half a percent taller and back, from where they sit.
      pose: (s, fade) => ({ transform: `scaleY(${1 + 0.0056 * fade * breath(s, 5.7)})` }),
    },
    {
      key: "flowers-left",
      src: flowersLeft,
      box: [993, 480, 797, 269],
      pivot: [1392, 688],
      // A slow sway plus a faster flutter, so the wind never looks like a metronome.
      pose: (s, fade) => ({ transform: `skewX(${(1.68 * wave(s, 5) + 0.23 * wave(s, 2.5, 0.1)) * fade}deg)` }),
    },
    {
      key: "flowers-right",
      src: flowersRight,
      box: [1749, 304, 648, 438],
      pivot: [2160, 680],
      pose: (s, fade) => ({ transform: `skewX(${(1.31 * wave(s, 5.2, -1.07) + 0.15 * wave(s, 2.6)) * fade}deg)` }),
    },
    {
      key: "branch",
      src: branch,
      box: [1956, 34, 444, 335],
      pivot: [2400, 364],
      pose: (s, fade) => ({ transform: `rotate(${1.15 * wave(s, 7, -0.2) * fade}deg)` }),
    },
  ],
};

// The artwork is 3:1 with empty cream on its left for the greeting. Phones have no room beside it, so there the frame
// is wider than the stage and pinned to the end: only the illustrated 62% shows. RTL mirrors it so the cream sits at the start.
export function HeroArt(props: SceneProps) {
  return (
    <LayeredScene
      scene={scene}
      sizes="(min-width: 1024px) 70vw, 162vw"
      priority
      frameClassName="absolute inset-y-0 end-0 w-[161.3%] lg:w-full rtl:-scale-x-100"
      {...props}
    />
  );
}
