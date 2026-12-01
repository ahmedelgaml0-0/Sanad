import { Types } from "mongoose";
import { User, type UserRecord } from "../users/user.model";
import type { UpdateProfileInput } from "./profile.validation";

export function findUser(id: string) {
  if (!Types.ObjectId.isValid(id)) return Promise.resolve(null);
  return User.findById(id).lean<UserRecord>();
}

export function updateUser(id: string, changes: UpdateProfileInput) {
  return User.findByIdAndUpdate(id, { $set: changes }, { new: true, runValidators: true }).lean<UserRecord>();
}
