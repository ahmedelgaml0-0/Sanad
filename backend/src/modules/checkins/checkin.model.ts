import { Schema, model, type InferSchemaType, type Types } from "mongoose";

export const MOODS = ["veryLow", "low", "okay", "good", "great"] as const;

const checkInSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    // The person's local date ("YYYY-MM-DD"), see days.ts.
    day: { type: String, required: true },
    mood: { type: String, enum: MOODS, required: true },
    // Private, never shown to anyone else.
    note: { type: String, trim: true, maxlength: 500, default: "" },
    // Demo accounts only: removed together with the demo user.
    expiresAt: { type: Date },
  },
  { timestamps: true },
);

// One check-in per person per day; also the index "last 30 days for this person" reads from.
checkInSchema.index({ userId: 1, day: 1 }, { unique: true });
checkInSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export type CheckInRecord = InferSchemaType<typeof checkInSchema> & { _id: Types.ObjectId };
export const CheckIn = model("CheckIn", checkInSchema);
