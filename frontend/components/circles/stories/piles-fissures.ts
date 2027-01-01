import { shift, type Box } from "@/components/motion/scene";
import eyes from "@/public/images/circles/stories/piles-fissures/eyes.webp";
import flower from "@/public/images/circles/stories/piles-fissures/flower.webp";
import left from "@/public/images/circles/stories/piles-fissures/left.webp";
import right from "@/public/images/circles/stories/piles-fissures/right.webp";
import stem from "@/public/images/circles/stories/piles-fissures/stem.webp";
import stump from "@/public/images/circles/stories/piles-fissures/stump.webp";
import { at, type Story } from "./story";

// Out in the open, a quick look left and right, and it hides again. Real mimosas do this when you touch them.
const face: [number, number] = [319, 245];
const FLOWER: Box = [102, 15, 430, 430];
const EYES: Box = [272, 228, 96, 35];

const open = (s: number) => at(s, [[0.1, 0], [0.8, 1], [1.9, 1], [2.12, -0.1], [2.28, 0.04], [2.42, 0]]);
const rise = (s: number) => at(s, [[0.1, 0], [0.8, -12], [1.88, -12], [2.1, 30], [2.7, 30], [3.3, 0]]);
const size = (s: number) => at(s, [[1.88, 1], [2.1, 0.92], [2.7, 0.92], [3.3, 1]]);
const glance = (s: number) => at(s, [[1, 0], [1.08, -13], [1.38, -13], [1.48, 13], [1.78, 13], [1.86, 0]]);
const blink = (s: number) => at(s, [[1.9, 1], [2, 0.1], [2.75, 0.1], [2.9, 1]]);

export const pilesFissures: Story = {
  durationS: 3.5,
  layers: [
    { key: "stem", src: stem, box: [286, 393, 44, 184], pose: (s) => ({ opacity: at(s, [[0.1, 0], [0.25, 1], [1.95, 1], [2.08, 0]]) }) },
    { key: "flower", src: flower, box: FLOWER, pivot: face, pose: (s) => ({ transform: `${shift(0, rise(s), FLOWER)} scale(${size(s)})` }) },
    {
      key: "eyes",
      src: eyes,
      box: EYES,
      pivot: face,
      pose: (s) => ({ transform: `${shift(glance(s), rise(s), EYES)} scale(${size(s)}, ${size(s) * blink(s)})` }),
    },
    { key: "stump", src: stump, box: [274, 548, 59, 76] },
    { key: "left", src: left, box: [10, 139, 329, 445], pivot: [296, 572], pose: (s) => ({ transform: `rotate(${-22 * open(s)}deg) scale(${1 - 0.06 * open(s)})` }) },
    { key: "right", src: right, box: [294, 126, 335, 458], pivot: [302, 572], pose: (s) => ({ transform: `rotate(${22 * open(s)}deg) scale(${1 - 0.06 * open(s)})` }) },
  ],
};
