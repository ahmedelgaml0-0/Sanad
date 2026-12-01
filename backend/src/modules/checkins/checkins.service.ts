import { unauthenticated } from "../auth/auth.errors";
import type { CheckInRecord } from "./checkin.model";
import * as repo from "./checkins.repository";
import type { SaveCheckInInput } from "./checkins.validation";
import { dayIn, daysBack } from "./days";

const STRIP_DAYS = 30;

export type CheckInView = { day: string; mood: string; note: string };
export type StripDay = { day: string; mood: string | null };

const toView = (c: CheckInRecord): CheckInView => ({ day: c.day, mood: c.mood, note: c.note ?? "" });

async function userOrFail(userId: string) {
  const user = await repo.findUser(userId);
  if (!user) throw unauthenticated();
  return user;
}

// Saving again on the same day replaces the earlier check-in: one mood per day.
export async function saveToday(userId: string, input: SaveCheckInInput): Promise<CheckInView> {
  const user = await userOrFail(userId);
  await repo.rememberTimeZone(user._id, input.timeZone);
  const saved = await repo.upsertCheckIn({
    userId: user._id,
    day: dayIn(input.timeZone),
    mood: input.mood,
    note: input.note,
    // A demo's check-ins disappear with the demo account.
    expiresAt: user.isDemo ? (user.expiresAt ?? undefined) : undefined,
  });
  return toView(saved);
}

// Reads use the time zone remembered from the last save (pages are rendered on the server, which has none of its own).
export async function getToday(userId: string): Promise<CheckInView | null> {
  const user = await userOrFail(userId);
  const found = await repo.findCheckIn(user._id, dayIn(user.timeZone));
  return found ? toView(found) : null;
}

// The last 30 days, oldest first, ending today; a day without a check-in has mood null.
export async function getRecent(userId: string): Promise<StripDay[]> {
  const user = await userOrFail(userId);
  const days = daysBack(dayIn(user.timeZone), STRIP_DAYS);
  const found = await repo.findCheckInsBetween(user._id, days[0], days.at(-1)!);
  const byDay = new Map(found.map((c) => [c.day, c.mood]));
  return days.map((day) => ({ day, mood: byDay.get(day) ?? null }));
}
