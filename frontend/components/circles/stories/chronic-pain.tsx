import { ease, shift, type Box } from "@/components/motion/scene";
import bell from "@/public/images/circles/stories/chronic-pain/bell.webp";
import plate from "@/public/images/circles/stories/chronic-pain/plate.webp";
import quiet from "@/public/images/circles/stories/chronic-pain/quiet.webp";
import ringLeft from "@/public/images/circles/stories/chronic-pain/ring-left.webp";
import ringRight from "@/public/images/circles/stories/chronic-pain/ring-right.webp";
import { at, type Story } from "./story";

// The bell hangs asleep, one drop touches it, and it keeps ringing long after the drop is gone.
const HIT = 1.05;
const SWING_S = 0.46;
const hook: [number, number] = [262, 80];
const DROP: Box = [394, 110, 30, 40];

// 1 at one end of a swing, -1 at the other. It never gets weaker: that's the point.
const swing = (s: number) => (s < HIT ? 1 : Math.cos((2 * Math.PI * (s - HIT)) / SWING_S));
const turn = (s: number) => {
  if (s < HIT) return at(s, [[0, 0], [0.45, 18]]);
  return (5 + 13 * swing(s)) * (1 - ease((s - 3.1) / 0.6));
};
const ringing = (s: number, side: 1 | -1) => {
  if (s < HIT) return at(s, [[0, 1], [0.25, 0]]);
  const beat = 0.25 + 0.75 * Math.max(0, side * swing(s));
  return beat + (1 - beat) * ease((s - 3.1) / 0.6);
};

export const chronicPain: Story = {
  durationS: 3.8,
  layers: [
    { key: "plate", src: plate, box: [10, 32, 357, 574] },
    { key: "ring-right", src: ringRight, box: [526, 88, 104, 93], pose: (s) => ({ opacity: ringing(s, -1) }) },
    { key: "ring-left", src: ringLeft, box: [221, 337, 79, 86], pose: (s) => ({ opacity: ringing(s, 1) }) },
    { key: "bell", src: bell, box: [180, 43, 414, 364], pivot: hook, pose: (s) => ({ transform: `rotate(${turn(s)}deg)` }) },
    {
      key: "quiet",
      src: quiet,
      box: [309, 120, 169, 137],
      pivot: hook,
      pose: (s) => ({ transform: `rotate(${turn(s)}deg)`, opacity: at(s, [[0.1, 0], [0.3, 1], [HIT, 1], [HIT + 0.08, 0]]) }),
    },
    {
      key: "drop",
      box: DROP,
      pivot: [409, 150],
      draw: (
        <svg viewBox="0 0 20 27" className="size-full">
          <path d="M10 0C13 7 19 12 19 18a9 9 0 0 1-18 0C1 12 7 7 10 0Z" fill="#9db9cc" />
          <path d="M6 15c-1.5 2-1.5 5 .5 7" fill="none" stroke="#dbe8ef" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      ),
      pose: (s) => {
        // Falls faster and faster, then flattens and is gone.
        const fall = Math.min(1, Math.max(0, (s - 0.68) / (HIT - 0.68))) ** 2;
        const splash = ease((s - HIT) / 0.2);
        return {
          transform: `${shift(0, -140 * (1 - fall), DROP)} scale(${1 + 1.2 * splash}, ${1 - 0.8 * splash})`,
          opacity: at(s, [[0.66, 0], [0.76, 1], [HIT, 1], [HIT + 0.2, 0]]),
        };
      },
    },
  ],
};
