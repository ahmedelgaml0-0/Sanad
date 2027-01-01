import type { CookieOptions } from "express";
import type { env } from "../../config/env";

type CookieEnv = Pick<typeof env, "NODE_ENV" | "CLIENT_ORIGIN">;

// httpOnly keeps the token away from page scripts (XSS); lax blocks it on cross-site form posts (CSRF).
export const baseCookieOptions = ({ NODE_ENV }: CookieEnv): CookieOptions => ({
  httpOnly: true,
  secure: NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
});

// Live, the website and the API are two subdomains, and the website's server reads this cookie too. Naming the website's
// host shares it with api.<host> below it, and with nothing else on the domain. On localhost a plain cookie already works.
export const sessionCookieOptions = (env: CookieEnv): CookieOptions => ({
  ...baseCookieOptions(env),
  ...(env.NODE_ENV === "production" && { domain: new URL(env.CLIENT_ORIGIN).hostname }),
});
