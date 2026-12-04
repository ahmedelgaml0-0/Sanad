"use client";

import { useRouter } from "next/navigation";
import { joinCircle, leaveCircle } from "@/lib/api/circles";
import type { CircleSlug } from "@/lib/circles";
import { routes } from "@/lib/routes";
import { showToast } from "@/lib/toast";
import type { CircleTab } from "@/types/circle";
import { useApiAction } from "../useApiAction";

type Options = {
  slug: CircleSlug;
  // The tab the person is on. A circle opens on a different tab once you're a member,
  // so the URL is pinned to this one first: joining from the guide keeps you in the guide.
  stayOn?: CircleTab;
};

export function useMembership({ slug, stayOn }: Options) {
  const router = useRouter();
  const join = useApiAction(joinCircle, { settleOnSuccess: true });
  const leave = useApiAction(leaveCircle, { settleOnSuccess: true });

  async function after(message: string) {
    if (stayOn) router.replace(routes.circle(slug, stayOn), { scroll: false });
    // Re-renders the server components (header, counts, sidebar lists) with the new membership.
    router.refresh();
    showToast(message);
  }

  return {
    join: async (doneMessage: string) => {
      if (await join.run(slug)) await after(doneMessage);
    },
    leave: async (doneMessage: string) => {
      const ok = await leave.run(slug);
      if (ok) await after(doneMessage);
      return ok !== null;
    },
    loading: join.loading || leave.loading,
    errorKey: join.errorKey ?? leave.errorKey,
  };
}
