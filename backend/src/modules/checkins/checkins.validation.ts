import { z } from "zod";
import { MOODS } from "./checkin.model";
import { isTimeZone } from "./days";

export const saveCheckInSchema = z.object({
  mood: z.enum(MOODS),
  note: z.string().trim().max(500).default(""),
  // The browser's own time zone, so "today" is the person's today.
  timeZone: z.string().max(64).refine(isTimeZone),
});

export type SaveCheckInInput = z.output<typeof saveCheckInSchema>;
