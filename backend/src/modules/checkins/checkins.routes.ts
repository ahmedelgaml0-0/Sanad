import { Router } from "express";
import { requireAuth } from "../../middleware/requireAuth";
import * as controller from "./checkins.controller";

// Every route works on the signed-in person's own check-ins; none takes a user id, so there is no way
// to ask for someone else's.
export const checkInRoutes = Router();

checkInRoutes.use(requireAuth);
checkInRoutes.put("/today", controller.saveToday);
checkInRoutes.get("/today", controller.getToday);
checkInRoutes.get("/recent", controller.getRecent);
