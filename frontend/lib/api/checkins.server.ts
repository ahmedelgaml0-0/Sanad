import type { CheckIn, StripDay } from "@/types/checkin";
import { serverRequest } from "./server";

// GET /checkins/today → today's check-in, or null.
export async function getTodayCheckIn(): Promise<CheckIn | null> {
  return (await serverRequest<{ checkIn: CheckIn | null }>("/checkins/today")).checkIn;
}

// GET /checkins/recent → the last 30 days, oldest first, ending today.
export async function getRecentCheckIns(): Promise<StripDay[]> {
  return (await serverRequest<{ days: StripDay[] }>("/checkins/recent")).days;
}
