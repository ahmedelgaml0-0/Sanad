import { shift, type Box } from "@/components/motion/scene";
import orangeAsleep from "@/public/images/circles/stories/crohns-ibd/orange-asleep.webp";
import orange from "@/public/images/circles/stories/crohns-ibd/orange.webp";
import plate from "@/public/images/circles/stories/crohns-ibd/plate.webp";
import yellowAwake from "@/public/images/circles/stories/crohns-ibd/yellow-awake.webp";
import yellow from "@/public/images/circles/stories/crohns-ibd/yellow.webp";
import { along, at, type Story } from "./story";

// Calm and flare on one plant: something travels around the loop (the gut), the flare wakes up and the calm goes to sleep.
const loop = along([[297, 566], [297, 530], [284, 500], [252, 476], [222, 448], [208, 415], [214, 380], [238, 347], [272, 323], [312, 307], [354, 297], [386, 280], [402, 254]]);
const BUMP: Box = [265, 545, 64, 42];
const orangeNeck: [number, number] = [403, 250];
const yellowNeck: [number, number] = [197, 326];
const orangeTurn = (s: number) => `rotate(${at(s, [[0, 0], [0.4, -5], [1.95, -5], [2.08, 5], [2.22, -3], [2.36, 2], [2.5, 0]])}deg)`;
const yellowTurn = (s: number) => `rotate(${at(s, [[0, 0], [0.4, 5], [2.2, 5], [2.8, 0]])}deg)`;

export const crohnsIbd: Story = {
  durationS: 3.1,
  layers: [
    { key: "plate", src: plate, box: [118, 214, 377, 416] },
    {
      key: "bump",
      box: BUMP,
      draw: <span className="block size-full rounded-[50%] bg-[linear-gradient(#b4b962,#a5aa50_55%,#92974a)]" />,
      pose: (s) => {
        const { x, y, deg } = loop(at(s, [[0.6, 0], [2, 1]]));
        const size = at(s, [[0.55, 0.5], [0.8, 1]]);
        return { transform: `${shift(x - 297, y - 566, BUMP)} rotate(${deg}deg) scale(${size})`, opacity: at(s, [[0.55, 0], [0.7, 1], [1.95, 1], [2.05, 0]]) };
      },
    },
    { key: "yellow", src: yellow, box: [48, 160, 236, 182], pivot: yellowNeck, pose: (s) => ({ transform: yellowTurn(s) }) },
    {
      key: "yellow-awake",
      src: yellowAwake,
      box: [142, 225, 99, 77],
      pivot: yellowNeck,
      pose: (s) => ({ transform: yellowTurn(s), opacity: at(s, [[0.1, 0], [0.25, 1], [2.35, 1], [2.5, 0]]) }),
    },
    { key: "orange", src: orange, box: [247, 10, 344, 252], pivot: orangeNeck, pose: (s) => ({ transform: orangeTurn(s) }) },
    {
      key: "orange-asleep",
      src: orangeAsleep,
      box: [352, 112, 123, 86],
      pivot: orangeNeck,
      pose: (s) => ({ transform: orangeTurn(s), opacity: at(s, [[0.1, 0], [0.25, 1], [1.97, 1], [2.03, 0]]) }),
    },
  ],
};
