import { cookies } from "next/headers";
import { SESSION_COOKIE } from "@/lib/sessionCookie";
import { apiRequest } from "./client";

// For server components: the browser isn't part of this request, so its session cookie is forwarded by hand.
export async function serverRequest<T>(path: string): Promise<T> {
  const session = (await cookies()).get(SESSION_COOKIE);
  return apiRequest<T>(path, { headers: session ? { cookie: `${SESSION_COOKIE}=${session.value}` } : {} });
}
