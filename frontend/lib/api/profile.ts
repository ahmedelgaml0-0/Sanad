import type { OwnProfile, UpdateProfileInput } from "@/types/profile";
import { apiRequest } from "./client";

// PATCH /me/profile → only the fields sent change. Errors: VALIDATION_ERROR.
export function updateProfile(input: UpdateProfileInput) {
  return apiRequest<{ profile: OwnProfile }>("/me/profile", { method: "PATCH", body: JSON.stringify(input) });
}
