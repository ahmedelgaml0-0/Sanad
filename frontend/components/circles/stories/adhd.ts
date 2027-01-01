import { ease, shift, type Box } from "@/components/motion/scene";
import plant from "@/public/images/circles/stories/adhd/plate.webp";
import pupilLeft from "@/public/images/circles/stories/adhd/pupil-left.webp";
import pupilRight from "@/public/images/circles/stories/adhd/pupil-right.webp";
import seed1 from "@/public/images/circles/stories/adhd/seed-1.webp";
import seed2 from "@/public/images/circles/stories/adhd/seed-2.webp";
import seed3 from "@/public/images/circles/stories/adhd/seed-3.webp";
import seed4 from "@/public/images/circles/stories/adhd/seed-4.webp";
import seed5 from "@/public/images/circles/stories/adhd/seed-5.webp";
import seed6 from "@/public/images/circles/stories/adhd/seed-6.webp";
import { at, type Story, type StoryLayer } from "./story";

// Seeds are thoughts: he follows one, the next takes his eyes away, then they all go at once.
const RAD = Math.PI / 180;
const HEAD: [number, number] = [183.5, 277];
const root: [number, number] = [189, 618];

// slot: where on the head it sits, in degrees. points: which way the seed faces in the picture. early: is in place at the start.
const seeds = [
  { src: seed2, box: [350, 155, 71, 85], points: -70, slot: -21, leaves: 0.85, early: true },
  { src: seed3, box: [402, 263, 92, 71], points: -31, slot: 10, leaves: 1.4, early: true },
  { src: seed1, box: [311, 19, 76, 89], points: -110, slot: -37, leaves: 1.9, early: true },
  { src: seed5, box: [530, 186, 78, 81], points: -52, slot: -6, leaves: 2.2, early: true },
  { src: seed4, box: [447, 74, 68, 85], points: -104, slot: -21, leaves: 2.35, early: false },
  { src: seed6, box: [552, 14, 78, 92], points: -72, slot: -37, leaves: 2.5, early: false },
] satisfies { src: StoryLayer["src"]; box: Box; points: number; slot: number; leaves: number; early: boolean }[];

// He leans towards whatever has his attention.
const lean = (s: number) => `rotate(${at(s, [[0, 0], [0.4, -1.5], [0.95, -1.5], [1.35, 1.2], [1.45, 1.2], [1.65, 3], [1.95, 3], [2.15, -1], [2.35, 2], [3, 0]])}deg)`;

// Eyes jump rather than glide, so each move takes a tenth of a second. Offsets are from where they rest in the picture.
const look = (degrees: number): [number, number] => [9.4 * Math.cos(degrees * RAD) - 8, 9.4 * Math.sin(degrees * RAD) + 5];
const glances: [second: number, to: [number, number]][] = [
  [0, [0, 0]], [0.15, [-8, 5]], [0.95, look(-15)], [1.3, look(-35)], [1.5, look(25)], [2, look(-75)], [2.3, look(5)], [2.55, look(-55)], [2.85, [0, 0]],
];
const gaze = (s: number, axis: 0 | 1) =>
  at(s, glances.flatMap(([second, to], i): [number, number][] => (i ? [[second, glances[i - 1][1][axis]], [second + 0.1, to[axis]]] : [[second, to[axis]]])));

function seedLayer({ src, box, points, slot, leaves, early }: (typeof seeds)[number], i: number): StoryLayer {
  const centre: [number, number] = [box[0] + box[2] / 2, box[1] + box[3] / 2];
  const homeX = HEAD[0] + 124 * Math.cos(slot * RAD) - centre[0];
  const homeY = HEAD[1] + 124 * Math.sin(slot * RAD) - centre[1];
  return {
    key: `seed-${i}`,
    src,
    box,
    pivot: centre,
    pose: (s) => {
      // 1: sitting on the head. 0: where the picture has it, floating away.
      const home = s < 0.6 ? ease(s / 0.55) : 1 - ease((s - leaves) / 1);
      const drift = s < 0.6 ? 0 : Math.sin(Math.PI * home);
      const opacity = early ? 1 : s < 0.6 ? 1 - ease(s / 0.3) : ease((s - leaves) / 0.25);
      return {
        transform: `${shift(homeX * home, homeY * home - 16 * drift, box)} rotate(${(slot - points) * home + 10 * drift}deg) scale(${1 - 0.3 * home})`,
        opacity,
      };
    },
  };
}

export const adhd: Story = {
  durationS: 3.7,
  layers: [
    ...seeds.map(seedLayer),
    { key: "plant", src: plant, box: [10, 99, 330, 527], pivot: root, pose: (s) => ({ transform: lean(s) }) },
    ...([
      ["pupil-left", pupilLeft, [147, 249, 25, 26]],
      ["pupil-right", pupilRight, [218, 249, 25, 25]],
    ] as [string, StoryLayer["src"], Box][]).map(([key, src, box]): StoryLayer => ({
      key,
      src,
      box,
      pivot: root,
      pose: (s) => ({ transform: `${lean(s)} ${shift(gaze(s, 0), gaze(s, 1), box)}` }),
    })),
  ],
};
