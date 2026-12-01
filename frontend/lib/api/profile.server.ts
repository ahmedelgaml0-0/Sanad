import { ApiError } from "./client";
import { serverRequest } from "./server";
import type { OwnProfile, PublicProfile } from "@/types/profile";

// GET /me/profile → the signed-in person's own profile (includes their settings).
export async function getMyProfile(): Promise<OwnProfile> {
  return (await serverRequest<{ profile: OwnProfile }>("/me/profile")).profile;
}

// GET /users/:id/profile → anyone's public profile; null when there's no such person.
export async function getProfile(id: string): Promise<PublicProfile | null> {
  try {
    return (await serverRequest<{ profile: PublicProfile }>(`/users/${encodeURIComponent(id)}/profile`)).profile;
  } catch (err) {
    if (err instanceof ApiError && err.code === "PROFILE_NOT_FOUND") return null;
    throw err;
  }
}
