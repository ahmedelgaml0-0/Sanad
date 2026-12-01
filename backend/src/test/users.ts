import request from "supertest";
import { app } from "../app";
import { SESSION_COOKIE } from "../modules/auth/auth.tokens";
import { cookieFrom } from "./cookies";

// Signs up a fresh account and returns its id and session cookie.
export async function signUpAs(penName: string, email = `${penName.toLowerCase()}@example.com`) {
  const res = await request(app).post("/api/v1/auth/sign-up").send({ penName, email, password: "a-long-calm-password" });
  return { id: res.body.user.id as string, cookie: cookieFrom(res, SESSION_COOKIE) };
}
