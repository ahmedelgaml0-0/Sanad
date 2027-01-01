import { getGuide } from "@/content/guides";
import type { Locale } from "@/i18n/config";
import type { CircleSlug } from "@/lib/circles";
import { postsEn } from "./en";
import type { CirclePost, CirclePostKind } from "./types";

export type PostFromCircle = CirclePost & { circle: CircleSlug };
// On home, a circle's posts are joined by the myths from its guide.
export type WallPost = Omit<PostFromCircle, "kind"> & { kind: CirclePostKind | "myth" };

const posts: Record<Locale, Record<CircleSlug, CirclePost[]>> = { en: postsEn };

export const postsOf = (locale: Locale, circle: CircleSlug): PostFromCircle[] => posts[locale][circle].map((post) => ({ ...post, circle }));

const WALL_SIZE = 18;
// Questions are the large cards with a character. A few give the wall its rhythm; more would crowd it.
const WALL_QUESTIONS = 3;
// How many cards down its column each question sits. All at zero, they line up in a row and the wall looks like a grid.
const QUESTION_DROP = [0, 2, 1];
const DAY_MS = 24 * 60 * 60 * 1000;

const startingAt = <T>(list: T[], index: number): T[] => {
  const cut = list.length > 0 ? index % list.length : 0;
  return [...list.slice(cut), ...list.slice(0, cut)];
};

// The short cards of one circle, posts and myths taking turns.
function shortPostsOf(locale: Locale, circle: CircleSlug): WallPost[] {
  const short = postsOf(locale, circle).filter((post) => post.kind !== "question");
  const myths = getGuide(locale, circle).myths.filter((myth) => !myth.alsoAPost);
  return Array.from({ length: Math.max(short.length, myths.length) }).flatMap((_, i): WallPost[] => [
    ...(myths[i] ? [{ circle, kind: "myth" as const, title: myths[i].myth, text: myths[i].fact }] : []),
    ...(short[i] ? [short[i]] : []),
  ]);
}

// Home's posts for a date. The order turns with the day, so tomorrow starts with something else,
// while a reload today always shows the same wall.
export function wallForDay(locale: Locale, circles: CircleSlug[], date: Date): WallPost[] {
  const day = Math.floor(date.getTime() / DAY_MS);
  const order = startingAt(circles, day);
  const questions: WallPost[] = order.slice(0, WALL_QUESTIONS).flatMap((circle) => postsOf(locale, circle).filter((post) => post.kind === "question"));

  // One from each circle, round after round, starting one circle later than the questions do:
  // that way neighbours usually come from different circles.
  const byCircle = startingAt(order, 1).map((circle) => startingAt(shortPostsOf(locale, circle), day));
  const rounds = Math.max(0, ...byCircle.map((list) => list.length));
  const wall = Array.from({ length: rounds })
    .flatMap((_, round) => byCircle.flatMap((list) => list.slice(round, round + 1)))
    .slice(0, WALL_SIZE - questions.length);

  // About one question per column.
  const total = wall.length + questions.length;
  questions.forEach((question, i) => wall.splice(Math.floor((i * total) / questions.length) + QUESTION_DROP[i], 0, question));
  return wall;
}
