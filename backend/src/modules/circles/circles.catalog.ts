// The circles Sanad ships with, in the order they're listed. Circles are curated: people can't create them.
// The slug is permanent (it's in URLs and in every membership); names and descriptions live in the frontend's messages.
export const CIRCLE_SLUGS = [
  "migraine",
  "adhd",
  "chronic-fatigue",
  "piles-fissures",
  "obesity",
  "chronic-pain",
  "crohns-ibd",
  "endometriosis",
] as const;

export type CircleSlug = (typeof CIRCLE_SLUGS)[number];

// A demo opens with a home page that already has something to say, so guests start in a few circles.
export const DEMO_CIRCLES: readonly CircleSlug[] = ["migraine", "adhd", "obesity"];
