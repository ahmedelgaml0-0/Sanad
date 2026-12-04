import { Schema, model, type InferSchemaType, type Types } from "mongoose";
import { CIRCLE_SLUGS } from "./circles.catalog";

// A row per circle, so memberships (and later posts and messages) point at a real document by id.
// Rows come from circles.catalog.ts at startup; see syncCatalog.
const circleSchema = new Schema(
  {
    slug: { type: String, required: true, enum: CIRCLE_SLUGS },
    order: { type: Number, required: true },
  },
  { timestamps: true },
);

circleSchema.index({ slug: 1 }, { unique: true });

export type CircleRecord = InferSchemaType<typeof circleSchema> & { _id: Types.ObjectId };
export const Circle = model("Circle", circleSchema);
