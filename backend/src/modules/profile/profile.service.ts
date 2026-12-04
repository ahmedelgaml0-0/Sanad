import { slugsOf } from "../circles/circles.service";
import { defaultAvatarFor, type AvatarKey } from "../users/avatars";
import type { UserRecord } from "../users/user.model";
import { profileNotFound } from "./profile.errors";
import * as repo from "./profile.repository";
import type { UpdateProfileInput } from "./profile.validation";

// Just the slug: the circle's name is the frontend's to show (and translate).
type CircleChip = { slug: string };

// What anyone signed in may see. Built field by field (never by spreading the user), so email, sessions,
// time zone or check-ins can't leak into another person's view by accident.
export type PublicProfile = {
  id: string;
  penName: string;
  avatar: AvatarKey;
  bio: string;
  conditions: string[];
  joinedAt: string;
  isDemo: boolean;
  isMe: boolean;
  // null = the person hid their circles.
  circles: CircleChip[] | null;
};

export type OwnProfile = PublicProfile & { showCircles: boolean };

async function toPublic(user: UserRecord, isMe: boolean): Promise<PublicProfile> {
  // You always see your own circles; others see them only if you allow it.
  const showCircles = isMe || user.showCircles !== false;
  return {
    id: user._id.toString(),
    penName: user.penName,
    avatar: (user.avatar as AvatarKey | undefined) ?? defaultAvatarFor(user._id),
    bio: user.bio ?? "",
    conditions: user.conditions ?? [],
    joinedAt: (user.createdAt as Date).toISOString(),
    isDemo: user.isDemo,
    isMe,
    circles: showCircles ? await slugsOf(user._id) : null,
  };
}

async function toOwn(user: UserRecord): Promise<OwnProfile> {
  return { ...(await toPublic(user, true)), showCircles: user.showCircles !== false };
}

export async function getMyProfile(userId: string): Promise<OwnProfile> {
  const user = await repo.findUser(userId);
  if (!user) throw profileNotFound();
  return toOwn(user);
}

export async function getProfile(viewerId: string, userId: string): Promise<PublicProfile | OwnProfile> {
  const user = await repo.findUser(userId);
  if (!user) throw profileNotFound();
  return viewerId === userId ? toOwn(user) : toPublic(user, false);
}

export async function updateMyProfile(userId: string, input: UpdateProfileInput): Promise<OwnProfile> {
  const user = await repo.updateUser(userId, input);
  if (!user) throw profileNotFound();
  return toOwn(user);
}
