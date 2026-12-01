// Ordered from lowest to highest; the order is also the order on screen.
export const MOODS = ["veryLow", "low", "okay", "good", "great"] as const;
export type Mood = (typeof MOODS)[number];

export type CheckInInput = {
  mood: Mood;
  note: string;
};

// "day" is the person's local date, "YYYY-MM-DD".
export type CheckIn = { day: string; mood: Mood; note: string };

// One square of the 30-day strip; null when that day has no check-in.
export type StripDay = { day: string; mood: Mood | null };
