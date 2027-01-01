// Must match backend/src/modules/users/avatars.ts. Each key has a transparent picture at public/images/avatars/<key>.webp.
// Real accounts start with a sprig and choose a plant person themselves; demo guests get a random one.
export const PLANT_PEOPLE = ["calla", "hydrangea", "wheat", "peony", "olive-tree", "acorn", "mint", "thistle"] as const;
export const SPRIGS = ["sprout", "fern", "lavender", "buttercup", "olive", "daisy", "eucalyptus", "blossom"] as const;
export type AvatarKey = (typeof PLANT_PEOPLE | typeof SPRIGS)[number];

export const avatarSrc = (key: AvatarKey) => `/images/avatars/${key}.webp`;

// The colour behind each picture: the same four tints the circles use.
export const avatarTint: Record<AvatarKey, string> = {
  calla: "bg-tint-lilac",
  hydrangea: "bg-tint-butter",
  wheat: "bg-tint-fern",
  peony: "bg-tint-peach",
  "olive-tree": "bg-tint-peach",
  acorn: "bg-tint-fern",
  mint: "bg-tint-lilac",
  thistle: "bg-tint-butter",
  sprout: "bg-tint-fern",
  fern: "bg-tint-peach",
  lavender: "bg-tint-lilac",
  buttercup: "bg-tint-butter",
  olive: "bg-tint-butter",
  daisy: "bg-tint-peach",
  eucalyptus: "bg-tint-lilac",
  blossom: "bg-tint-fern",
};
