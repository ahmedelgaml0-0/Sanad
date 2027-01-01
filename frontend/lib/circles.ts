// Must match backend/src/modules/circles/circles.catalog.ts. The API speaks in slugs only;
// each circle's name, tagline and description are in messages (circles.items.<slug>), its guide in content/guides.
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

export const isCircleSlug = (value: string): value is CircleSlug => (CIRCLE_SLUGS as readonly string[]).includes(value);

// Each circle is one plant character, used everywhere the circle appears, so it's recognisable at a glance.
export const circleArt = (slug: CircleSlug) => ({
  character: `/images/circles/${slug}.webp`,
  // Cropped to the face: the whole plant is too small to read in a 32px icon.
  face: `/images/circles/${slug}-face.webp`,
});

// The colour behind each character. Four soft tints shared by every circle, so new circles need no new colours.
export const circleTint: Record<CircleSlug, string> = {
  migraine: "bg-tint-lilac",
  adhd: "bg-tint-fern",
  "chronic-fatigue": "bg-tint-butter",
  "piles-fissures": "bg-tint-peach",
  obesity: "bg-tint-peach",
  "chronic-pain": "bg-tint-fern",
  "crohns-ibd": "bg-tint-lilac",
  endometriosis: "bg-tint-butter",
};

// Below this, a member count makes a new circle look empty instead of new.
const MIN_MEMBERS_SHOWN = 10;
export const showsMembers = (memberCount: number) => memberCount >= MIN_MEMBERS_SHOWN;
