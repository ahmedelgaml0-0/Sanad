import { ease, shift, wave, type Box, type SceneLayer } from "./scene";

// Two arcs: the classic watercolour bird. Its wings beat by squashing it vertically around its body.
const bird = (
  <svg viewBox="0 0 24 10" className="size-full overflow-visible">
    <path d="M1 6 Q 6.5 0.5 12 6 Q 17.5 0.5 23 6" fill="none" stroke="#6a5b4e" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

type Flight = {
  // Where the lead bird appears and leaves, in artwork pixels.
  from: [number, number];
  to: [number, number];
  // Seconds into the scene when it appears, and how long the crossing takes.
  start: number;
  duration: number;
  // The lead bird's wingspan in artwork pixels; the second one is a little smaller, as if further away.
  span?: number;
};

// A pair crossing once per visit and leaving the picture, so every later cycle matches the painting, which has no birds.
export function birdPair({ from, to, start, duration, span = 40 }: Flight): SceneLayer[] {
  const height = span * 0.42;
  return [
    { dx: 0, dy: 0, delay: 0, size: 1, beat: 0 },
    { dx: -span * 2, dy: span * 0.4, delay: 0.4, size: 0.82, beat: 0.17 },
  ].map(({ dx, dy, delay, size, beat }, i) => {
    const box: Box = [from[0] + dx - span / 2, from[1] + dy - height / 2, span, height];
    const begin = start + delay;
    const end = begin + duration;
    return {
      key: `bird-${i}`,
      draw: bird,
      box,
      once: true,
      pose: (s: number) => {
        const p = Math.min(1, Math.max(0, (s - begin) / duration));
        // Flaps in bursts, then glides: the burst strength itself rises and falls every ~3s.
        const burst = 0.5 + 0.5 * wave(s, 3.2, i);
        const wings = 0.75 + 0.4 * burst * Math.cos((2 * Math.PI * (s + beat)) / 0.45);
        const x = (to[0] - from[0]) * p;
        const y = (to[1] - from[1]) * p + span * 0.13 * wave(s, 2.4, i);
        return {
          transform: `${shift(x, y, box)} scale(${size}, ${size * wings})`,
          opacity: 0.85 * ease((s - begin) / 0.9) * ease((end - s) / 1.2),
        };
      },
    };
  });
}
