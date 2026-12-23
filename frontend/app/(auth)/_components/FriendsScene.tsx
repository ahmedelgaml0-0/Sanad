"use client";

import { birdPair } from "@/components/motion/birds";
import { LayeredScene, type SceneProps } from "@/components/motion/LayeredScene";
import { breath, shift, wave, type Box, type Scene } from "@/components/motion/scene";
import friends from "@/public/images/auth/friends/friends.webp";
import meadowFront from "@/public/images/auth/friends/meadow-front.webp";
import mist from "@/public/images/auth/friends/mist.webp";
import plate from "@/public/images/auth/friends/plate.webp";
import still from "@/public/images/auth/friends/still.webp";
import sun from "@/public/images/auth/friends/sun.webp";
import vineLeft from "@/public/images/auth/friends/vine-left.webp";
import vineRight from "@/public/images/auth/friends/vine-right.webp";
import { MEADOW_ID, meadowLean } from "./meadowWind";

const MIST: Box = [42, 103, 1038, 444];

// skewX leans the tips the opposite way to rotate, hence the minus.
const grassSway = (s: number, fade: number) => ({ transform: `skewX(${-meadowLean(s) * fade}deg)` });

// Two friends in the mountains (1122×1302).
const scene: Scene = {
  frame: { w: 1122, h: 1302 },
  durationS: 15,
  still,
  plate,
  layers: [
    {
      key: "sun",
      src: sun,
      box: [550, 43, 222, 134],
      pose: (s, fade) => ({ filter: `brightness(${1 + 0.08 * fade * breath(s, 5)})` }),
    },
    {
      key: "sun-glow",
      // A warm halo reaching past the sun that swells and shrinks: a change in size is far easier to notice
      // than a change in brightness on an already-bright sun.
      draw: <div className="size-full rounded-full bg-[radial-gradient(circle,rgb(255_222_120/0.75)_0,rgb(255_226_140/0.35)_35%,transparent_68%)]" />,
      box: [450, -85, 420, 420],
      pose: (s, fade) => {
        const glow = breath(s, 5);
        return { opacity: fade * (0.35 + 0.65 * glow), transform: `scale(${0.88 + 0.22 * glow})` };
      },
    },
    {
      key: "mist",
      src: mist,
      box: MIST,
      // Drifts a little sideways and thins, like the landing hero's morning mist.
      pose: (s, fade) => ({ transform: shift(20 * fade * wave(s, 18), 0, MIST), opacity: 1 - 0.2 * fade * breath(s, 7.5) }),
    },
    {
      key: "friends",
      src: friends,
      box: [102, 306, 970, 888],
      pivot: [560, 1140],
      // Breathing, from where they sit: the same calm rhythm as the landing hero.
      pose: (s, fade) => ({ transform: `scaleY(${1 + 0.005 * fade * breath(s, 5.6)})` }),
    },
    {
      key: "vine-left",
      src: vineLeft,
      box: [3, 427, 256, 611],
      pivot: [126, 965],
      // The same wind as the grass, arriving a moment apart from side to side, plus a flutter of its own.
      pose: (s, fade) => ({ transform: `rotate(${(0.45 * meadowLean(s - 0.2) + 0.25 * wave(s, 2.7)) * fade}deg)` }),
    },
    {
      key: "vine-right",
      src: vineRight,
      box: [833, 274, 286, 735],
      pivot: [955, 975],
      pose: (s, fade) => ({ transform: `rotate(${(0.4 * meadowLean(s - 0.4) + 0.2 * wave(s, 3.1, 1)) * fade}deg)` }),
    },
    {
      key: "meadow-front",
      src: meadowFront,
      box: [3, 839, 1116, 420],
      // Leans from the ground, so the tall grass at the sides moves most and the roots stay put.
      pivot: [561, 1200],
      pose: grassSway,
    },
    // Across the mountains and over the top of the sun, fading before the edge of the painting.
    ...birdPair({ from: [230, 170], to: [920, 70], start: 1.5, duration: 9.5, span: 30 }),
  ],
  // The strip at the bottom of the page sways with the painting's grass, in the same gusts.
  linked: [{ id: MEADOW_ID, pose: grassSway }],
};

export function FriendsScene(props: SceneProps) {
  return <LayeredScene scene={scene} sizes="50vw" controlClassName="bottom-[9%] end-[12%]" {...props} />;
}
