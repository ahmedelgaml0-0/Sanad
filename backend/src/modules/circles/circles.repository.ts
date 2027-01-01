import { Types } from "mongoose";
import { User, type UserRecord } from "../users/user.model";
import { Circle, type CircleRecord } from "./circle.model";
import { CIRCLE_SLUGS, type CircleSlug } from "./circles.catalog";
import { Membership } from "./membership.model";

// Makes the circles collection match the catalog. Safe to run on every start: an upsert per circle
// creates the missing ones and leaves existing ids (which memberships point at) untouched.
export async function syncCatalog() {
  await Circle.bulkWrite(
    CIRCLE_SLUGS.map((slug, order) => ({
      updateOne: { filter: { slug }, update: { $set: { order }, $setOnInsert: { slug } }, upsert: true },
    })),
  );
}

export function listCircles() {
  return Circle.find().sort({ order: 1 }).lean<CircleRecord[]>();
}

export function findCircleBySlug(slug: string) {
  // Anything outside the catalog can't exist, so it isn't worth a query.
  if (!(CIRCLE_SLUGS as readonly string[]).includes(slug)) return Promise.resolve(null);
  return Circle.findOne({ slug: slug as CircleSlug }).lean<CircleRecord>();
}

export function findUser(userId: string) {
  if (!Types.ObjectId.isValid(userId)) return Promise.resolve(null);
  return User.findById(userId).lean<UserRecord>();
}

// Counted from the memberships themselves instead of a stored counter: demo memberships are removed by a
// TTL index, which no app code sees, so a counter kept with $inc would slowly drift. The index makes counting cheap.
export async function memberCounts(): Promise<Map<string, number>> {
  const rows = await Membership.aggregate<{ _id: Types.ObjectId; count: number }>([
    { $group: { _id: "$circleId", count: { $sum: 1 } } },
  ]);
  return new Map(rows.map((row) => [row._id.toString(), row.count]));
}

export function memberCount(circleId: Types.ObjectId) {
  return Membership.countDocuments({ circleId });
}

export async function joinedCircleIds(userId: Types.ObjectId): Promise<Set<string>> {
  const rows = await Membership.find({ userId }, { circleId: 1 }).lean();
  return new Set(rows.map((row) => row.circleId.toString()));
}

export async function isMember(circleId: Types.ObjectId, userId: Types.ObjectId) {
  return (await Membership.exists({ circleId, userId })) !== null;
}

// Joining twice is fine: the upsert finds the existing row. Two joins at the same instant can't make two rows either:
// the filter matches the unique index exactly, and for that case MongoDB retries the losing insert as an update itself.
export async function addMembership(circleId: Types.ObjectId, userId: Types.ObjectId, expiresAt?: Date) {
  await Membership.updateOne(
    { circleId, userId },
    { $setOnInsert: { circleId, userId, ...(expiresAt && { expiresAt }) } },
    { upsert: true },
  );
}

// For a user created a moment ago, who can't be in any circle yet, so plain inserts are safe.
export async function addFirstMemberships(slugs: readonly CircleSlug[], userId: Types.ObjectId, expiresAt?: Date) {
  const circles = await Circle.find({ slug: { $in: slugs } }, { _id: 1 }).lean();
  await Membership.insertMany(circles.map((circle) => ({ circleId: circle._id, userId, ...(expiresAt && { expiresAt }) })));
}

export async function removeMembership(circleId: Types.ObjectId, userId: Types.ObjectId) {
  await Membership.deleteOne({ circleId, userId });
}

// The newest few members who show their circles, for the avatars in a circle's header.
// People who hid their circles are skipped here too, or the switch on their profile would mean nothing.
export function visibleMembers(circleId: Types.ObjectId, limit: number) {
  return Membership.aggregate<{ user: Pick<UserRecord, "_id" | "avatar"> }>([
    { $match: { circleId } },
    { $sort: { createdAt: -1 } },
    { $lookup: { from: User.collection.name, localField: "userId", foreignField: "_id", as: "user", pipeline: [{ $project: { avatar: 1, showCircles: 1 } }] } },
    { $unwind: "$user" },
    { $match: { "user.showCircles": { $ne: false } } },
    { $limit: limit },
    { $project: { "user._id": 1, "user.avatar": 1 } },
  ]);
}

// A person's circles, in catalog order.
export async function circlesOf(userId: Types.ObjectId): Promise<CircleRecord[]> {
  const ids = [...(await joinedCircleIds(userId))].map((id) => new Types.ObjectId(id));
  return Circle.find({ _id: { $in: ids } }).sort({ order: 1 }).lean<CircleRecord[]>();
}
