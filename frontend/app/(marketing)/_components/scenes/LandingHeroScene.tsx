"use client";

import { birdPair } from "@/components/motion/birds";
import { LayeredScene, type SceneProps } from "@/components/motion/LayeredScene";
import { breath, shift, wave, type Box, type Scene } from "@/components/motion/scene";
import flowersFront from "@/public/images/landing/hero/flowers-front.webp";
import mist from "@/public/images/landing/hero/mist.webp";
import plate from "@/public/images/landing/hero/plate.webp";
import still from "@/public/images/landing/hero/still.webp";
import sun from "@/public/images/landing/hero/sun.webp";
import vineRight from "@/public/images/landing/hero/vine-right.webp";
import woman from "@/public/images/landing/hero/woman.webp";

const MIST: Box = [32, 104, 944, 549];

// A woman resting in the mountains at sunrise (1280×1100). Starts on load: it's the first thing a visitor sees.
const scene: Scene = {
  frame: { w: 1280, h: 1100 },
  durationS: 15,
  still,
  plate,
  layers: [
    {
      key: "sun",
      src: sun,
      box: [493, 78, 247, 137],
      pose: (s, fade) => {
        const glow = fade * breath(s, 6);
        return { opacity: 1 - 0.18 * glow, filter: `brightness(${1 + 0.07 * glow})` };
      },
    },
    {
      key: "mist",
      src: mist,
      box: MIST,
      // Drifts a little sideways and thins, like morning mist lifting.
      pose: (s, fade) => ({ transform: shift(26 * fade * wave(s, 18), 0, MIST), opacity: 1 - 0.22 * fade * breath(s, 7.5) }),
    },
    {
      key: "woman",
      src: woman,
      box: [350, 42, 894, 977],
      pivot: [900, 975],
      // Breathing, from where she sits: the same calm rhythm as the home hero.
      pose: (s, fade) => ({ transform: `scaleY(${1 + 0.0055 * fade * breath(s, 5.6)})` }),
    },
    {
      key: "vine-right",
      src: vineRight,
      box: [828, 35, 452, 996],
      pivot: [1205, 1015],
      // Tall, so a small angle is plenty: 1° moves its top leaves ~17px.
      pose: (s, fade) => ({ transform: `rotate(${(1 * wave(s, 7.2, -0.3) + 0.18 * wave(s, 3.1)) * fade}deg)` }),
    },
    {
      key: "flowers-front",
      src: flowersFront,
      box: [159, 362, 518, 659],
      pivot: [360, 1010],
      // Out of step with the vine, so the two sides never sway as one block.
      pose: (s, fade) => ({ transform: `skewX(${(1.5 * wave(s, 5.4, 0.6) + 0.22 * wave(s, 2.6)) * fade}deg)` }),
    },
    // Across the mountains and over the top of the sun (a brief silhouette), fading before the vine's leaves.
    ...birdPair({ from: [330, 200], to: [810, 70], start: 1.5, duration: 9, span: 34 }),
  ],
};

export function LandingHeroScene(props: SceneProps) {
  return <LayeredScene scene={scene} sizes="(min-width: 768px) 60vw, 100vw" priority controlClassName="bottom-[7%] end-[8%]" {...props} />;
}
