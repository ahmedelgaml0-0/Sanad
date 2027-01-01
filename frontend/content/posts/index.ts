import type { Locale } from "@/i18n/config";
import type { CircleSlug } from "@/lib/circles";
import { postsEn } from "./en";
import type { CirclePost } from "./types";

const posts: Record<Locale, Record<CircleSlug, CirclePost[]>> = { en: postsEn };

// One post from each circle, then the next from each, so no circle fills the top of the page.
export function postsFromCircles(locale: Locale, slugs: CircleSlug[]): (CirclePost & { circle: CircleSlug })[] {
  const perCircle = slugs.map((circle) => posts[locale][circle].map((post) => ({ ...post, circle })));
  const longest = Math.max(0, ...perCircle.map((list) => list.length));
  return Array.from({ length: longest }, (_, i) => perCircle.flatMap((list) => list.slice(i, i + 1))).flat();
}
