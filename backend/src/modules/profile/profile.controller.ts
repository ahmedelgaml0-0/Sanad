import type { Request, Response } from "express";
import { parseInput } from "../../utils/validate";
import * as profileService from "./profile.service";
import { updateProfileSchema } from "./profile.validation";

export async function getMyProfile(req: Request, res: Response) {
  res.json({ profile: await profileService.getMyProfile(req.auth!.userId) });
}

export async function getProfile(req: Request<{ id: string }>, res: Response) {
  res.json({ profile: await profileService.getProfile(req.auth!.userId, req.params.id) });
}

export async function updateMyProfile(req: Request, res: Response) {
  const input = parseInput(updateProfileSchema, req.body);
  res.json({ profile: await profileService.updateMyProfile(req.auth!.userId, input) });
}
