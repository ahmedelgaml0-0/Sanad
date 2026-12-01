import type { Request, Response } from "express";
import { parseInput } from "../../utils/validate";
import * as checkInService from "./checkins.service";
import { saveCheckInSchema } from "./checkins.validation";

export async function saveToday(req: Request, res: Response) {
  const input = parseInput(saveCheckInSchema, req.body);
  res.json({ checkIn: await checkInService.saveToday(req.auth!.userId, input) });
}

export async function getToday(req: Request, res: Response) {
  res.json({ checkIn: await checkInService.getToday(req.auth!.userId) });
}

export async function getRecent(req: Request, res: Response) {
  res.json({ days: await checkInService.getRecent(req.auth!.userId) });
}
