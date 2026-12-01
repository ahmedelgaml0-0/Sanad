// Calendar days as "YYYY-MM-DD" strings in a given time zone. Strings, not Dates: a check-in belongs to
// the person's day, and "2026-12-01" means the same thing on every server.

// en-CA formats as YYYY-MM-DD.
export function dayIn(timeZone: string, at = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(at);
}

// Counting days on the date itself (at UTC midnight) so daylight-saving changes can't skip or repeat a day.
export function daysBack(today: string, count: number): string[] {
  const end = Date.parse(`${today}T00:00:00Z`);
  return Array.from({ length: count }, (_, i) => new Date(end - (count - 1 - i) * 86_400_000).toISOString().slice(0, 10));
}

export function isTimeZone(value: string): boolean {
  try {
    new Intl.DateTimeFormat("en", { timeZone: value });
    return true;
  } catch {
    return false;
  }
}
