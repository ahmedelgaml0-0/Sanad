import { z } from "zod";
import { AVATARS } from "../users/avatars";

const condition = z.string().trim().min(2).max(30);

// strict(): any field not listed (email, isDemo, emailVerifiedAt…) is refused, so this endpoint can only
// ever change what the profile form shows. Without it, a crafted request could set fields it shouldn't.
export const updateProfileSchema = z
  .object({
    penName: z.string().trim().min(2).max(40),
    bio: z.string().trim().max(160),
    // Duplicates are dropped ignoring case, then at most 3 remain.
    conditions: z
      .array(condition)
      .max(3)
      .transform((tags) => tags.filter((tag, i) => tags.findIndex((t) => t.toLowerCase() === tag.toLowerCase()) === i)),
    avatar: z.enum(AVATARS),
    showCircles: z.boolean(),
  })
  .partial()
  .strict();

export type UpdateProfileInput = z.output<typeof updateProfileSchema>;
