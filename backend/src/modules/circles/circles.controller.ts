import type { Request, Response } from "express";
import * as circlesService from "./circles.service";

export async function listCircles(req: Request, res: Response) {
  res.json({ circles: await circlesService.listCircles(req.auth?.userId) });
}

export async function getCircle(req: Request<{ slug: string }>, res: Response) {
  res.json({ circle: await circlesService.getCircle(req.params.slug, req.auth?.userId) });
}

export async function join(req: Request<{ slug: string }>, res: Response) {
  res.json({ circle: await circlesService.join(req.auth!.userId, req.params.slug) });
}

export async function leave(req: Request<{ slug: string }>, res: Response) {
  res.json({ circle: await circlesService.leave(req.auth!.userId, req.params.slug) });
}
