"use client";

import { useRouter } from "next/navigation";
import { updateProfile } from "@/lib/api/profile";
import type { UpdateProfileInput } from "@/types/profile";
import { useApiAction } from "../useApiAction";

export function useUpdateProfile() {
  const router = useRouter();
  const { run, loading, errorKey } = useApiAction(updateProfile, { settleOnSuccess: true });

  async function save(input: UpdateProfileInput) {
    const result = await run(input);
    // Re-renders the server components (this page, the sidebar avatar, the pen name in the greeting) with the new data.
    if (result) router.refresh();
    return result;
  }

  return { save, loading, errorKey };
}
