import type { Types } from "mongoose";

// The illustrated avatars people choose from; the frontend has an image for each (public/images/avatars/<key>.webp).
export const AVATARS = ["sprout", "fern", "lavender", "buttercup", "olive", "daisy", "eucalyptus", "blossom"] as const;
export type AvatarKey = (typeof AVATARS)[number];

// Until someone picks one, their avatar comes from their id: stable for them, and since ids end in a counter,
// people who join one after another usually get different ones. Nothing needs storing or migrating.
export function defaultAvatarFor(id: Types.ObjectId | string): AvatarKey {
  return AVATARS[parseInt(id.toString().slice(-6), 16) % AVATARS.length];
}
