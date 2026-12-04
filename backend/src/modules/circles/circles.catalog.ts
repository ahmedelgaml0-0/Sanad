// The circles Sanad ships with, in the order they're listed. Circles are curated: people can't create them.
// The slug is permanent (it's in URLs and in every membership); names and descriptions live in the frontend's messages.
export const CIRCLE_SLUGS = ["migraine", "chronic-pain", "chronic-fatigue", "crohns-ibd"] as const;

export type CircleSlug = (typeof CIRCLE_SLUGS)[number];
