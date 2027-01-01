import { randomInt } from "node:crypto";
import type { Types } from "mongoose";

// Must match frontend/lib/avatars.ts, which has a picture for each.
// Plant people look like someone, so real accounts only get one by choosing it.
export const PLANT_PEOPLE = ["calla", "hydrangea", "wheat", "peony", "olive-tree", "acorn", "mint", "thistle"] as const;
export const SPRIGS = ["sprout", "fern", "lavender", "buttercup", "olive", "daisy", "eucalyptus", "blossom"] as const;
export const AVATARS = [...PLANT_PEOPLE, ...SPRIGS] as const;
export type AvatarKey = (typeof AVATARS)[number];

// Demo guests start as one of the plant people: a guest rarely opens "Edit profile", so they'd never see them.
export function randomPlantPerson(): AvatarKey {
  return PLANT_PEOPLE[randomInt(PLANT_PEOPLE.length)];
}

// Until someone picks one, they get a sprig from their id: stable for them, and since ids end in a counter,
// people who join one after another usually get different ones. Nothing needs storing or migrating.
export function defaultAvatarFor(id: Types.ObjectId | string): AvatarKey {
  return SPRIGS[parseInt(id.toString().slice(-6), 16) % SPRIGS.length];
}
