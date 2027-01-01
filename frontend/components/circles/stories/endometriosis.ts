import { shift, type Box } from "@/components/motion/scene";
import flower1 from "@/public/images/circles/stories/endometriosis/flower-1.webp";
import flower2 from "@/public/images/circles/stories/endometriosis/flower-2.webp";
import flower3 from "@/public/images/circles/stories/endometriosis/flower-3.webp";
import plate from "@/public/images/circles/stories/endometriosis/plate.webp";
import pupilLeft from "@/public/images/circles/stories/endometriosis/pupil-left.webp";
import pupilRight from "@/public/images/circles/stories/endometriosis/pupil-right.webp";
import { at, type Story, type StoryLayer } from "./story";

// Flowers open where they don't belong, down on the roots, and she looks at each one.
const flowers: { key: string; src: StoryLayer["src"]; box: Box; joint: [number, number]; opens: number }[] = [
  { key: "flower-1", src: flower1, box: [92, 440, 116, 119], joint: [180, 551], opens: 0.9 },
  { key: "flower-2", src: flower2, box: [357, 394, 94, 114], joint: [369, 501], opens: 1.45 },
  { key: "flower-3", src: flower3, box: [432, 471, 115, 123], joint: [440, 588], opens: 1.95 },
];

const pupils: { key: string; src: StoryLayer["src"]; box: Box }[] = [
  { key: "pupil-left", src: pupilLeft, box: [256, 222, 29, 24] },
  { key: "pupil-right", src: pupilRight, box: [328, 232, 28, 23] },
];

// How far the eyes are from where they rest in the picture: straight ahead, then flower by flower.
const eyesX = (s: number) => at(s, [[0.1, 0], [0.3, -2], [1, -2], [1.12, -11], [1.55, -11], [1.67, 6], [2.05, 6], [2.17, 9], [2.6, 9], [2.85, 0]]);
const eyesY = (s: number) => at(s, [[0.1, 0], [0.3, -14], [1, -14], [1.12, -4], [1.55, -4], [1.67, -3], [2.05, -3], [2.17, -4], [2.6, -4], [2.85, 0]]);

export const endometriosis: Story = {
  durationS: 3,
  layers: [
    { key: "plate", src: plate, box: [100, 10, 411, 620] },
    ...flowers.map(({ key, src, box, joint, opens }): StoryLayer => ({
      key,
      src,
      box,
      pivot: joint,
      pose: (s) => {
        const size = at(s, [[0, 1], [0.3, 0], [opens, 0], [opens + 0.22, 1.14], [opens + 0.4, 1]]);
        return { transform: `rotate(${at(s, [[0.3, 0], [0.31, -25], [opens, -25], [opens + 0.3, 0]])}deg) scale(${size})` };
      },
    })),
    ...pupils.map(({ key, src, box }): StoryLayer => ({ key, src, box, pose: (s) => ({ transform: shift(eyesX(s), eyesY(s), box) }) })),
  ],
};
