import { shift, type Box } from "@/components/motion/scene";
import awake from "@/public/images/circles/stories/chronic-fatigue/awake.webp";
import coil from "@/public/images/circles/stories/chronic-fatigue/coil.webp";
import front from "@/public/images/circles/stories/chronic-fatigue/front.webp";
import plate from "@/public/images/circles/stories/chronic-fatigue/plate.webp";
import { at, type Story } from "./story";

// It wakes up and tries to get up, twice, and there's nothing left to do it with.
const centre: [number, number] = [418, 317];
const COIL: Box = [266, 165, 306, 305];
const AWAKE: Box = [346, 252, 149, 91];

const effort = (s: number) => at(s, [[0.4, 0], [1, 0.45], [1.3, 0.36], [2, 1], [2.45, 1], [3.6, -0.05], [3.9, 0]]);
const tremble = (s: number) => at(s, [[1.6, 0], [1.9, 1], [2.4, 1], [2.6, 0]]) * 1.3 * Math.sin(34 * s);
const move = (s: number, box: Box) => `${shift(-6 * effort(s), -76 * effort(s), box)} rotate(${-9 * effort(s) + tremble(s)}deg)`;

export const chronicFatigue: Story = {
  durationS: 4.1,
  layers: [
    { key: "plate", src: plate, box: [10, 33, 621, 573] },
    { key: "coil", src: coil, box: COIL, pivot: centre, pose: (s) => ({ transform: move(s, COIL) }) },
    {
      key: "awake",
      src: awake,
      box: AWAKE,
      pivot: centre,
      pose: (s) => ({ transform: move(s, AWAKE), opacity: at(s, [[0.2, 0], [0.32, 1], [2.7, 1], [2.85, 0]]) }),
    },
    // The leaves it lies behind, once more, in front of it.
    { key: "front", src: front, box: [202, 323, 429, 253] },
  ],
};
