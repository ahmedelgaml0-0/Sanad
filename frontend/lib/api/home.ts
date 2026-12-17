import type { NavBadges } from "@/types/nav";

// Badges pull people back, so they only ever count something real that is waiting for you (an answer to your question,
// later). Nothing like that exists yet, so there are none: a made-up dot would be a nudge with nothing behind it.
export async function getNavBadges(): Promise<NavBadges> {
  // Later: GET /me/badges
  return { notifications: false };
}
