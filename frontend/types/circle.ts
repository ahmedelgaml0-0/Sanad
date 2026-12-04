import type { AvatarKey } from "@/lib/avatars";
import type { CircleSlug } from "@/lib/circles";

// What the API returns for a circle. members: a few faces for the header (empty for visitors).
export type Circle = {
  slug: CircleSlug;
  memberCount: number;
  joined: boolean;
  members: { avatar: AvatarKey }[];
};

export type CircleTab = "guide" | "posts";
