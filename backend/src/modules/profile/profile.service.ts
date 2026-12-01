import { defaultAvatarFor, type AvatarKey } from "../users/avatars";
import type { UserRecord } from "../users/user.model";
import { profileNotFound } from "./profile.errors";
import * as repo from "./profile.repository";
import type { UpdateProfileInput } from "./profile.validation";

// Will hold { id, slug, name } once circles exist; empty until then.
type CircleChip = { id: string; slug: string; name: string };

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

function circlesOf(_user: UserRecord): CircleChip[] {
  return []; // Circles module not built yet.
}

function toPublic(user: UserRecord, isMe: boolean): PublicProfile {
  return {
    id: user._id.toString(),
    penName: user.penName,
    avatar: (user.avatar as AvatarKey | undefined) ?? defaultAvatarFor(user._id),
    bio: user.bio ?? "",
    conditions: user.conditions ?? [],
    joinedAt: (user.createdAt as Date).toISOString(),
    isDemo: user.isDemo,
    isMe,
    // You always see your own circles; others see them only if you allow it.
    circles: isMe || user.showCircles !== false ? circlesOf(user) : null,
  };
}

function toOwn(user: UserRecord): OwnProfile {
  return { ...toPublic(user, true), showCircles: user.showCircles !== false };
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
