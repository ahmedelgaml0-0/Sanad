import type { RequestHandler } from "express";
import { authenticate } from "../modules/auth/auth.service";
import { SESSION_COOKIE } from "../modules/auth/auth.tokens";
import { AppError } from "../utils/AppError";

// For pages anyone may read but that show more to members: sets req.auth when the session is valid,
// and carries on as a visitor when there's no session or it has expired.
export const optionalAuth: RequestHandler = async (req, _res, next) => {
  const token = req.cookies?.[SESSION_COOKIE];
  if (token) {
    try {
      req.auth = await authenticate(token);
    } catch (err) {
      if (!(err instanceof AppError && err.status === 401)) throw err;
    }
  }
  next();
};
