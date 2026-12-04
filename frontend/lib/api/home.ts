import type { FeedStory } from "@/types/story";
import type { Circle } from "@/types/circle";
import type { CirclePeer } from "@/types/community";
import type { NavBadges } from "@/types/nav";
import { listCircles } from "./circles.server";
import { circlePeersMock, homeFeedMock, navBadgesMock } from "./mocks/home";

// Personal data: different for every person, so never cached (unlike the landing page's data).
// When the endpoints exist, these call the API server-side with the forwarded session cookie, like getCurrentUser.

export async function getHomeFeed(now: Date): Promise<FeedStory[]> {
  // Later: GET /feed
  return homeFeedMock(now.getTime());
}

const SUGGESTIONS = 3;

// Real data: the circles you haven't joined yet, in catalog order.
export async function getSuggestedCircles(): Promise<Circle[]> {
  return (await listCircles()).filter((circle) => !circle.joined).slice(0, SUGGESTIONS);
}

export async function getCirclePeers(): Promise<CirclePeer[]> {
  // Later: GET /circles/presence
  return circlePeersMock;
}

export async function getNavBadges(): Promise<NavBadges> {
  // Later: GET /me/badges
  return navBadgesMock;
}
