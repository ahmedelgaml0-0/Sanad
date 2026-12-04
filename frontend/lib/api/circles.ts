import type { CircleSlug } from "@/lib/circles";
import type { Circle } from "@/types/circle";
import { apiRequest } from "./client";

type MembershipResult = Pick<Circle, "slug" | "memberCount" | "joined">;

// PUT /circles/:slug/membership → joins. Safe to repeat: joining twice is still one membership.
export async function joinCircle(slug: CircleSlug): Promise<MembershipResult> {
  return (await apiRequest<{ circle: MembershipResult }>(`/circles/${slug}/membership`, { method: "PUT" })).circle;
}

// DELETE /circles/:slug/membership → leaves. Safe to repeat as well.
export async function leaveCircle(slug: CircleSlug): Promise<MembershipResult> {
  return (await apiRequest<{ circle: MembershipResult }>(`/circles/${slug}/membership`, { method: "DELETE" })).circle;
}
