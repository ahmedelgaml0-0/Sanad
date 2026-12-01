"use client";

import { useRouter } from "next/navigation";
import { useToggleAction } from "@/hooks/useToggleAction";
import { updateProfile } from "@/lib/api/profile";

// A real switch (role="switch"): screen readers announce it as on/off, and Space toggles it.
export function CirclesVisibilitySwitch({ initiallyOn, label }: { initiallyOn: boolean; label: string }) {
  const router = useRouter();
  const { on, toggle } = useToggleAction(initiallyOn, async (next) => {
    await updateProfile({ showCircles: next });
    router.refresh();
  });

  return (
    <label className="flex cursor-pointer items-center gap-3 text-[15px] text-ink">
      {label}
      <button
        type="button"
        role="switch"
        aria-checked={on}
        onClick={toggle}
        className={`relative h-7 w-12 rounded-full transition-colors ${on ? "bg-primary-solid" : "bg-border"}`}
      >
        <span className={`absolute top-1 size-5 rounded-full bg-surface shadow transition-[inset-inline-start] ${on ? "start-6" : "start-1"}`} />
      </button>
    </label>
  );
}
