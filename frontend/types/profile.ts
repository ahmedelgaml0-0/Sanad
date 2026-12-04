import type { AvatarKey } from "@/lib/avatars";
import type { CircleSlug } from "@/lib/circles";

// Only the slug: the name comes from messages, so it reads right in every language.
export type CircleChip = { slug: CircleSlug };

// What the API returns for any profile. circles is null when the person hid them.
export type PublicProfile = {
  id: string;
  penName: string;
  avatar: AvatarKey;
  bio: string;
  conditions: string[];
  joinedAt: string;
  isDemo: boolean;
  isMe: boolean;
  circles: CircleChip[] | null;
};

export type OwnProfile = PublicProfile & { showCircles: boolean };

export type UpdateProfileInput = Partial<{
  penName: string;
  bio: string;
  conditions: string[];
  avatar: AvatarKey;
  showCircles: boolean;
}>;
