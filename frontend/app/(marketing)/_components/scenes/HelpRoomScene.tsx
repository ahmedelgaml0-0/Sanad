"use client";

import { LayeredScene, type SceneProps } from "@/components/motion/LayeredScene";
import { bell, breath, cycle, shift, wave, type Box, type Scene, type SceneLayer } from "@/components/motion/scene";
import curtain from "@/public/images/landing/help-room/curtain.webp";
import leavesOutside from "@/public/images/landing/help-room/leaves-outside.webp";
import plate from "@/public/images/landing/help-room/plate.webp";
import still from "@/public/images/landing/help-room/still.webp";
import vaseFlowers from "@/public/images/landing/help-room/vase-flowers.webp";

// One soft S-curve; blurred, it reads as a curl of steam.
const wisp = (
  <svg viewBox="0 0 90 170" preserveAspectRatio="none" className="size-full blur-[4px]">
    <path d="M45 166 C 28 136, 62 112, 45 84 S 30 36, 48 6" fill="none" stroke="#fffdf8" strokeWidth="15" strokeLinecap="round" />
  </svg>
);

// Steam over a cup: two wisps out of step, each rising, swaying and fading, again and again.
function steam(cupX: number, rimY: number, key: string): SceneLayer[] {
  return [
    { dx: -12, period: 4.2, phase: 0 },
    { dx: 12, period: 4.8, phase: 2.1 },
  ].map(({ dx, period, phase }, i) => {
    const box: Box = [cupX + dx - 45, rimY - 170, 90, 170];
    return {
      key: `${key}-${i}`,
      draw: wisp,
      box,
      pivot: [cupX + dx, rimY],
      pose: (s: number, fade: number) => {
        const t = cycle(s, period, phase);
        return {
          transform: `${shift(8 * Math.sin(2 * Math.PI * t), -80 * t, box)} scale(${1 + 0.3 * t}, ${0.8 + 0.3 * t})`,
          // Invisible at both ends of a cycle, so the jump back to the rim never shows.
          opacity: 0.9 * bell(t) ** 1.2 * fade,
        };
      },
    };
  });
}

// Warm specks of dust drifting slowly in the light in front of the window: against the green leaves outside
// they catch the eye without being loud. Each floats on its own rhythm and fades before it jumps back.
const mote = <div className="size-full rounded-full bg-[radial-gradient(circle,rgb(255_249_228/0.95)_0_30%,rgb(255_240_200/0.4)_55%,transparent_72%)]" />;

function dust(): SceneLayer[] {
  const specks: [number, number][] = [[790, 250], [860, 140], [930, 210], [1010, 110], [1080, 230], [1150, 160], [1220, 260], [1260, 90]];
  return specks.map(([x, y], i) => {
    const box: Box = [x - 7, y - 7, 14, 14];
    const period = 7 + (i % 3) * 1.1;
    return {
      key: `dust-${i}`,
      draw: mote,
      box,
      pose: (s: number, fade: number) => {
        const t = cycle(s, period, i * 1.3);
        const dx = 18 * Math.sin(2 * Math.PI * t + i) - 10 * t;
        const dy = -55 * t;
        return { transform: shift(dx, dy, box), opacity: 0.95 * bell(t) * fade };
      },
    };
  });
}

// Two cups by a window (1400×700). Loops while on screen.
const scene: Scene = {
  frame: { w: 1400, h: 700 },
  durationS: 14,
  still,
  plate,
  layers: [
    {
      key: "light",
      // Sunlight through the window brightening and softening, drawn in code.
      draw: <div className="size-full bg-[radial-gradient(ellipse_at_50%_45%,rgb(255_247_222/0.6),transparent_70%)]" />,
      box: [720, 0, 680, 360],
      pose: (s, fade) => ({ opacity: 0.9 * fade * breath(s, 7) }),
    },
    {
      key: "leaves-outside",
      src: leavesOutside,
      box: [773, 0, 576, 313],
      pivot: [1060, -30],
      pose: (s, fade) => ({ transform: `rotate(${(1.8 * wave(s, 6.6, 0.2) + 0.3 * wave(s, 2.9)) * fade}deg)` }),
    },
    {
      key: "curtain",
      src: curtain,
      box: [66, 18, 477, 428],
      pivot: [300, 18],
      // Hangs from the rod: the top stays put, the hem drifts.
      pose: (s, fade) => ({ transform: `skewX(${2.6 * wave(s, 8, -0.8) * fade}deg)` }),
    },
    {
      key: "vase-flowers",
      src: vaseFlowers,
      box: [305, 123, 362, 187],
      pivot: [470, 282],
      pose: (s, fade) => ({ transform: `skewX(${(2.2 * wave(s, 4.8, 1.1) + 0.3 * wave(s, 2.3)) * fade}deg)` }),
    },
    ...dust(),
    ...steam(432, 402, "steam-green"),
    ...steam(980, 400, "steam-cream"),
  ],
};

export function HelpRoomScene(props: SceneProps) {
  return <LayeredScene scene={scene} sizes="(min-width: 768px) 55vw, 100vw" controlClassName="bottom-[4%] end-[3%]" {...props} />;
}
