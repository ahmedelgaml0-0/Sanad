import { isCircleSlug } from "@/lib/circles";
import type { Circle } from "@/types/circle";
import { ApiError } from "./client";
import { serverRequest } from "./server";

// GET /circles → every circle, with "joined" for the signed-in person. Works for visitors too.
export async function listCircles(): Promise<Circle[]> {
  return (await serverRequest<{ circles: Circle[] }>("/circles")).circles;
}

// GET /circles/:slug → one circle; null when there's no such circle.
export async function getCircle(slug: string): Promise<Circle | null> {
  if (!isCircleSlug(slug)) return null;
  try {
    return (await serverRequest<{ circle: Circle }>(`/circles/${slug}`)).circle;
  } catch (err) {
    if (err instanceof ApiError && err.code === "CIRCLE_NOT_FOUND") return null;
    throw err;
  }
}
