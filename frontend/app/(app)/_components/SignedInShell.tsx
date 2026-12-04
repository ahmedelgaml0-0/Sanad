import type { ReactNode } from "react";
import { requireUser } from "@/lib/api/auth.server";
import { AppShell } from "./AppShell";

// Every page in (app) is for signed-in people: no valid session means a trip to sign-in.
export async function SignedInShell({ children }: { children: ReactNode }) {
  const user = await requireUser();
  return <AppShell user={user}>{children}</AppShell>;
}
