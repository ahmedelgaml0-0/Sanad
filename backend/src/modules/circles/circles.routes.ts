import { Router } from "express";
import { optionalAuth } from "../../middleware/optionalAuth";
import { requireAuth } from "../../middleware/requireAuth";
import * as controller from "./circles.controller";

export const circleRoutes = Router();

// Readable without signing in, so a visitor who lands on a guide can see the circle behind it.
circleRoutes.get("/", optionalAuth, controller.listCircles);
circleRoutes.get("/:slug", optionalAuth, controller.getCircle);
// PUT and DELETE because membership is a state, not an event: sending either twice changes nothing more.
circleRoutes.put("/:slug/membership", requireAuth, controller.join);
circleRoutes.delete("/:slug/membership", requireAuth, controller.leave);
