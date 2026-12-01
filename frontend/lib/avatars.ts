// Must match backend/src/modules/users/avatars.ts. Each key has an image at public/images/avatars/<key>.webp.
export const AVATARS = ["sprout", "fern", "lavender", "buttercup", "olive", "daisy", "eucalyptus", "blossom"] as const;
export type AvatarKey = (typeof AVATARS)[number];

export const avatarSrc = (key: AvatarKey) => `/images/avatars/${key}.webp`;
