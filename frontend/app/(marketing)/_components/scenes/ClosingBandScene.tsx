"use client";

import { LayeredScene, type SceneProps } from "@/components/motion/LayeredScene";
import { birdPair } from "@/components/motion/birds";
import { bell, cycle, shift, wave, type Box, type Scene, type SceneLayer } from "@/components/motion/scene";
import flowersRight from "@/public/images/landing/closing-band/flowers-right.webp";
import leavesLeft from "@/public/images/landing/closing-band/leaves-left.webp";
import plate from "@/public/images/landing/closing-band/plate.webp";
import still from "@/public/images/landing/closing-band/still.webp";
import stillTall from "@/public/images/landing/cta-band-mobile.webp";

const speck = <div className="size-full rounded-full bg-[radial-gradient(circle,rgb(246_205_110/0.95)_0_35%,transparent_70%)]" />;

// Pollen lifting off the yellow flowers and drifting up and away, each speck on its own rhythm.
function pollen(heads: [number, number][]): SceneLayer[] {
  return heads.map(([x, y], i) => {
    const box: Box = [x - 8, y - 8, 16, 16];
    const period = 5.5 + (i % 3) * 0.6;
    return {
      key: `pollen-${i}`,
      draw: speck,
      box,
      pose: (s: number, fade: number) => {
        const t = cycle(s, period, i * 0.9);
        return { transform: shift(-(30 + i * 6) * t + 6 * Math.sin(3 * Math.PI * t), -(90 + i * 10) * t, box), opacity: 0.9 * bell(t) * fade };
      },
    };
  });
}

// Hills with leaves on the left and yellow flowers on the right (2400×640).
const wide: Scene = {
  frame: { w: 2400, h: 640 },
  durationS: 12,
  still,
  plate,
  layers: [
    {
      key: "leaves-left",
      src: leavesLeft,
      box: [0, 281, 597, 359],
      pivot: [85, 640],
      pose: (s, fade) => ({ transform: `rotate(${(1.2 * wave(s, 6.2, 0.4) + 0.2 * wave(s, 2.7)) * fade}deg)` }),
    },
    {
      key: "flowers-right",
      src: flowersRight,
      box: [1904, 315, 496, 325],
      pivot: [2245, 640],
      pose: (s, fade) => ({ transform: `skewX(${(1.5 * wave(s, 5.2, -0.9) + 0.22 * wave(s, 2.4)) * fade}deg)` }),
    },
    ...pollen([[1955, 465], [2055, 390], [2080, 375], [2125, 400], [2160, 350], [2230, 350], [2280, 370]]),
    // High in the empty strip above the heading: the heading never starts above y≈110 at any width.
    ...birdPair({ from: [500, 88], to: [2060, 26], start: 1.2, duration: 9.2 }),
  ],
};

// The phone version (800×900) has no layers: its painting stays still and only the pollen moves over it.
// No birds: on phones the text fills the sky they'd cross.
const tall: Scene = {
  frame: { w: 800, h: 900 },
  durationS: 12,
  still: stillTall,
  layers: pollen([[632, 750], [655, 740], [700, 725], [710, 742], [735, 728]]),
};

// Both behave like object-fit: cover, anchored to the bottom: the frame is at least as wide as the band
// and at least as tall, measured with container units on the host.
export function ClosingBandScene(props: SceneProps) {
  return (
    <>
      <LayeredScene
        scene={wide}
        sizes="100vw"
        hostClassName="[container-type:size]"
        frameClassName="absolute bottom-0 left-1/2 aspect-[2400/640] w-[max(100cqw,375cqh)] -translate-x-1/2"
        controlClassName="end-4 bottom-4"
        {...props}
        className={`${props.className ?? ""} hidden md:block`}
      />
      <LayeredScene
        scene={tall}
        sizes="100vw"
        hostClassName="[container-type:size]"
        frameClassName="absolute bottom-0 left-1/2 aspect-[800/900] w-[max(100cqw,88.9cqh)] -translate-x-1/2"
        // The phone painting is small: the button goes in the empty top corner instead of over the flowers.
        controlClassName="end-4 top-4"
        {...props}
        className={`${props.className ?? ""} md:hidden`}
      />
    </>
  );
}
