// Must match backend/src/modules/circles/circles.catalog.ts. The API speaks in slugs only;
// each circle's name, tagline and description are in messages (circles.items.<slug>), its guide in content/guides.
export const CIRCLE_SLUGS = ["migraine", "chronic-pain", "chronic-fatigue", "crohns-ibd"] as const;
export type CircleSlug = (typeof CIRCLE_SLUGS)[number];

export const isCircleSlug = (value: string): value is CircleSlug => (CIRCLE_SLUGS as readonly string[]).includes(value);

// Each circle has one art set, used everywhere it appears, so a circle is recognisable at a glance.
export const circleArt = (slug: CircleSlug) => ({
  banner: `/images/circles/${slug}-banner.webp`,
  icon: `/images/circles/${slug}-icon.webp`,
});
