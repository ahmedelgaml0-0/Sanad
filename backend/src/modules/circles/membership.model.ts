import { Schema, model, type InferSchemaType, type Types } from "mongoose";

// Its own collection, not a members array on the circle: an array would grow without limit
// (documents are capped at 16 MB) and every join would rewrite the same busy document.
const membershipSchema = new Schema(
  {
    circleId: { type: Schema.Types.ObjectId, ref: "Circle", required: true },
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    // Demo accounts only: removed together with the demo user.
    expiresAt: { type: Date },
  },
  { timestamps: true },
);

// One membership per person per circle, enforced by the database rather than by checking first.
// Also serves "members of this circle" and member counts.
membershipSchema.index({ circleId: 1, userId: 1 }, { unique: true });
// "Which circles is this person in?"
membershipSchema.index({ userId: 1 });
membershipSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export type MembershipRecord = InferSchemaType<typeof membershipSchema> & { _id: Types.ObjectId };
export const Membership = model("Membership", membershipSchema);
