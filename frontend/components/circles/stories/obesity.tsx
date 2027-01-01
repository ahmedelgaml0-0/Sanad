import { shift, type Box } from "@/components/motion/scene";
import child from "@/public/images/circles/stories/obesity/child.webp";
import parentStripe from "@/public/images/circles/stories/obesity/parent-stripe.webp";
import plate from "@/public/images/circles/stories/obesity/plate.webp";
import stripe from "@/public/images/circles/stories/obesity/stripe.webp";
import { along, at, type Story } from "./story";

// What's passed on is the stripe (the genes), never the size: nobody in this story grows.
const down = along([[228, 262], [268, 326], [296, 380], [305, 440], [301, 486], [312, 516], [336, 516], [366, 496], [390, 472], [410, 447]]);
const DROP: Box = [203, 246, 50, 32];
const childStem: [number, number] = [349, 507];
const wiggle = (s: number) => `rotate(${at(s, [[2, 0], [2.15, -4], [2.35, 3], [2.55, -1.5], [2.75, 0]])}deg)`;

export const obesity: Story = {
  durationS: 2.9,
  layers: [
    { key: "plate", src: plate, box: [22, 10, 540, 620] },
    {
      key: "glow",
      src: parentStripe,
      box: [143, 72, 375, 243],
      pose: (s) => ({
        clipPath: `inset(0 0 0 ${at(s, [[0.35, 100], [0.95, 0]])}%)`,
        opacity: at(s, [[0.95, 1], [1.7, 0]]),
        filter: "brightness(1.18) saturate(1.1)",
      }),
    },
    { key: "child", src: child, box: [339, 288, 280, 234], pivot: childStem, pose: (s) => ({ transform: wiggle(s) }) },
    {
      key: "stripe",
      src: stripe,
      box: [395, 346, 216, 116],
      pivot: childStem,
      pose: (s) => ({
        transform: wiggle(s),
        opacity: s < 1.9 ? at(s, [[0, 1], [0.35, 0]]) : 1,
        clipPath: `inset(0 ${s < 0.4 ? 0 : at(s, [[1.9, 100], [2.45, 0]])}% 0 0)`,
      }),
    },
    {
      key: "drop",
      box: DROP,
      draw: <span className="block size-full rounded-full bg-[radial-gradient(ellipse_at_50%_35%,#ff9a35,#f47408_65%)] shadow-[0_0_0.5rem_#ffd27a]" />,
      pose: (s) => {
        const { x, y, deg } = down(at(s, [[0.85, 0], [2, 1]]));
        return { transform: `${shift(x - 228, y - 262, DROP)} rotate(${deg}deg)`, opacity: at(s, [[0.8, 0], [0.95, 1], [1.95, 1], [2.05, 0]]) };
      },
    },
  ],
};
