import { shift, type Box } from "@/components/motion/scene";
import arm from "@/public/images/circles/stories/migraine/arm.webp";
import closed from "@/public/images/circles/stories/migraine/closed.webp";
import leaf from "@/public/images/circles/stories/migraine/leaf.webp";
import plate from "@/public/images/circles/stories/migraine/plate.webp";
import zig1 from "@/public/images/circles/stories/migraine/zig-1.webp";
import zig2 from "@/public/images/circles/stories/migraine/zig-2.webp";
import zig3 from "@/public/images/circles/stories/migraine/zig-3.webp";
import { at, type Story, type StoryLayer } from "./story";

// She's waving at you, the lights start to flicker, and her hand goes up to cover her eyes.
const shoulder: [number, number] = [309, 455];
const wrist: [number, number] = [421, 218];
const LEAF: Box = [176, 136, 252, 95];
const raise = (s: number) => at(s, [[0, 0], [0.5, 62], [1.75, 62], [2.35, -3], [2.5, 0]]);
const wave = (s: number) => at(s, [[0.3, 0], [0.55, 14], [0.75, -10], [0.95, 14], [1.15, -10], [1.4, 0]]);

const zigzags: { key: string; src: StoryLayer["src"]; box: Box }[] = [
  { key: "zig-1", src: zig1, box: [415, 14, 81, 131] },
  { key: "zig-2", src: zig2, box: [461, 15, 65, 131] },
  { key: "zig-3", src: zig3, box: [504, 31, 49, 117] },
];

export const migraine: Story = {
  durationS: 3.8,
  layers: [
    { key: "plate", src: plate, box: [87, 10, 415, 620] },
    { key: "closed", src: closed, box: [201, 124, 178, 178], pose: (s) => ({ opacity: at(s, [[0.1, 1], [0.24, 0], [2.12, 0], [2.26, 1]]) }) },
    ...zigzags.map(({ key, src, box }, i): StoryLayer => ({
      key,
      src,
      box,
      pose: (s) => {
        const starts = 1.3 + 0.16 * i;
        // Restless until the hand is up, then they calm down to the picture.
        const restless = s < 1 ? 0 : at(s, [[starts, 1], [2.6, 1], [3.5, 0]]);
        const flicker = 0.3 * restless * (0.5 + 0.5 * Math.sin(17 * s + 2 * i));
        return {
          transform: shift(4 * restless * Math.sin(23 * s + 2 * i), 5 * restless * Math.sin(19 * s + i), box),
          opacity: (s < 1 ? at(s, [[0, 1], [0.25, 0]]) : at(s, [[starts, 0], [starts + 0.08, 1]])) * (1 - flicker),
        };
      },
    })),
    { key: "arm", src: arm, box: [305, 200, 152, 264], pivot: shoulder, pose: (s) => ({ transform: `rotate(${raise(s)}deg)` }) },
    {
      key: "leaf",
      src: leaf,
      box: LEAF,
      pivot: shoulder,
      // Turns with the arm, and on top of that around its own wrist.
      pose: (s) => {
        const [x, y] = [wrist[0] - shoulder[0], wrist[1] - shoulder[1]];
        return { transform: `rotate(${raise(s)}deg) ${shift(x, y, LEAF)} rotate(${wave(s)}deg) ${shift(-x, -y, LEAF)}` };
      },
    },
  ],
};
