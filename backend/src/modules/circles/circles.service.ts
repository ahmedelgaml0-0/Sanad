import { unauthenticated } from "../auth/auth.errors";
import { defaultAvatarFor, type AvatarKey } from "../users/avatars";
import type { UserRecord } from "../users/user.model";
import type { CircleRecord } from "./circle.model";
import { DEMO_CIRCLES } from "./circles.catalog";
import { circleNotFound } from "./circles.errors";
import * as repo from "./circles.repository";

const PREVIEW_MEMBERS = 3;

// Only ids and numbers: every word shown about a circle (name, description, guide) is the frontend's,
// so translating Sanad never touches the API.
export type CircleSummary = { slug: string; memberCount: number; joined: boolean };
export type CircleDetail = CircleSummary & { members: { avatar: AvatarKey }[] };

// viewerId is undefined for visitors who aren't signed in.
export async function listCircles(viewerId?: string): Promise<CircleDetail[]> {
  const [circles, counts, joined] = await Promise.all([repo.listCircles(), repo.memberCounts(), joinedIds(viewerId)]);
  return Promise.all(
    circles.map(async (circle) => ({
      slug: circle.slug,
      memberCount: counts.get(circle._id.toString()) ?? 0,
      joined: joined.has(circle._id.toString()),
      members: await faces(circle, viewerId),
    })),
  );
}

export async function getCircle(slug: string, viewerId?: string): Promise<CircleDetail> {
  const circle = await circleOrFail(slug);
  const [summary, members] = await Promise.all([summarize(circle, viewerId), faces(circle, viewerId)]);
  return { ...summary, members };
}

export async function join(userId: string, slug: string): Promise<CircleSummary> {
  const [circle, user] = await Promise.all([circleOrFail(slug), userOrFail(userId)]);
  // A demo's memberships disappear with the demo account.
  await repo.addMembership(circle._id, user._id, user.isDemo ? (user.expiresAt ?? undefined) : undefined);
  return summarize(circle, userId);
}

// The memberships carry the demo's own end date, so both disappear together.
export async function joinDemoCircles(demo: Pick<UserRecord, "_id" | "expiresAt">) {
  await repo.addFirstMemberships(DEMO_CIRCLES, demo._id, demo.expiresAt ?? undefined);
}

export async function leave(userId: string, slug: string): Promise<CircleSummary> {
  const [circle, user] = await Promise.all([circleOrFail(slug), userOrFail(userId)]);
  await repo.removeMembership(circle._id, user._id);
  return summarize(circle, userId);
}

// For profiles: the circles a person belongs to, as slugs.
export async function slugsOf(userId: CircleRecord["_id"]): Promise<{ slug: string }[]> {
  return (await repo.circlesOf(userId)).map((circle) => ({ slug: circle.slug }));
}

// Visitors get the count but no faces: who belongs to a health circle is for members of Sanad only.
async function faces(circle: CircleRecord, viewerId?: string): Promise<CircleDetail["members"]> {
  if (!viewerId) return [];
  const members = await repo.visibleMembers(circle._id, PREVIEW_MEMBERS);
  return members.map(({ user }) => ({ avatar: (user.avatar as AvatarKey | undefined) ?? defaultAvatarFor(user._id) }));
}

async function circleOrFail(slug: string) {
  const circle = await repo.findCircleBySlug(slug);
  if (!circle) throw circleNotFound();
  return circle;
}

async function userOrFail(userId: string) {
  const user = await repo.findUser(userId);
  if (!user) throw unauthenticated();
  return user;
}

async function joinedIds(viewerId?: string): Promise<Set<string>> {
  const user = viewerId ? await repo.findUser(viewerId) : null;
  return user ? repo.joinedCircleIds(user._id) : new Set();
}

async function summarize(circle: CircleRecord, viewerId?: string): Promise<CircleSummary> {
  const user = viewerId ? await repo.findUser(viewerId) : null;
  const [memberCount, joined] = await Promise.all([
    repo.memberCount(circle._id),
    user ? repo.isMember(circle._id, user._id) : Promise.resolve(false),
  ]);
  return { slug: circle.slug, memberCount, joined };
}
