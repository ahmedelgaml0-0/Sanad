import type { CheckIn, CheckInInput } from "@/types/checkin";
import { apiRequest } from "./client";

// PUT /checkins/today → saves today's mood and private note; saving again the same day replaces it.
// The browser's time zone goes along, so "today" is the person's today.
export function saveCheckIn(input: CheckInInput) {
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  return apiRequest<{ checkIn: CheckIn }>("/checkins/today", { method: "PUT", body: JSON.stringify({ ...input, timeZone }) });
}
