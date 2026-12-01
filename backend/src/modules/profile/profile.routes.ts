import { Router } from "express";
import { requireAuth } from "../../middleware/requireAuth";
import * as controller from "./profile.controller";

// Profiles are for members only: they can carry health details people chose to share with the community.
export const profileRoutes = Router();

profileRoutes.get("/me/profile", requireAuth, controller.getMyProfile);
profileRoutes.patch("/me/profile", requireAuth, controller.updateMyProfile);
profileRoutes.get("/users/:id/profile", requireAuth, controller.getProfile);
