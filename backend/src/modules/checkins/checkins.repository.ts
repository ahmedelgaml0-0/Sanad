import { mongo, Types } from "mongoose";
import { User, type UserRecord } from "../users/user.model";
import { CheckIn, type CheckInRecord } from "./checkin.model";

export function findUser(userId: string) {
  if (!Types.ObjectId.isValid(userId)) return Promise.resolve(null);
  return User.findById(userId).lean<UserRecord>();
}

export async function rememberTimeZone(userId: Types.ObjectId, timeZone: string) {
  await User.updateOne({ _id: userId, timeZone: { $ne: timeZone } }, { $set: { timeZone } });
}

type SaveInput = { userId: Types.ObjectId; day: string; mood: string; note: string; expiresAt?: Date };

// Insert-or-replace in one step. Two saves at the same instant can both try to insert; the unique index
// refuses the second (11000), and retrying once turns it into an update.
export async function upsertCheckIn({ userId, day, mood, note, expiresAt }: SaveInput): Promise<CheckInRecord> {
  const save = () =>
    CheckIn.findOneAndUpdate(
      { userId, day },
      { $set: { mood, note }, ...(expiresAt && { $setOnInsert: { expiresAt } }) },
      { upsert: true, new: true, runValidators: true },
    ).lean<CheckInRecord>();
  try {
    return (await save())!;
  } catch (err) {
    if (err instanceof mongo.MongoServerError && err.code === 11000) return (await save())!;
    throw err;
  }
}

export function findCheckIn(userId: Types.ObjectId, day: string) {
  return CheckIn.findOne({ userId, day }).lean<CheckInRecord>();
}

export function findCheckInsBetween(userId: Types.ObjectId, from: string, to: string) {
  return CheckIn.find({ userId, day: { $gte: from, $lte: to } }, { day: 1, mood: 1 }).lean<CheckInRecord[]>();
}
