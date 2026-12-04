"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, LogOut } from "lucide-react";
import { useTranslations } from "next-intl";
import type { CircleSlug } from "@/lib/circles";
import type { CircleTab } from "@/types/circle";
import { LeaveCircleDialog } from "./LeaveCircleDialog";

// "Joined" is a state, not an action, so it's soft; leaving sits one step away, behind the menu and a confirmation.
export function MembershipMenu({ slug, stayOn }: { slug: CircleSlug; stayOn?: CircleTab }) {
  const t = useTranslations("circles");
  const name = t(`items.${slug}.name`);
  const [open, setOpen] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  // Close on a click outside or Escape, like any menu.
  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label={t("membership", { name })}
        className="inline-flex min-h-11 items-center gap-2 rounded-full bg-sage-tint ps-5 pe-4 text-[15px] font-semibold text-forest transition-colors hover:bg-cream"
      >
        {t("joined")}
        <Check aria-hidden="true" className="size-4" strokeWidth={2.25} />
        <ChevronDown aria-hidden="true" className={`size-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="absolute end-0 top-full z-20 mt-2 min-w-48 rounded-2xl bg-surface p-1.5 shadow-float">
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              setConfirming(true);
            }}
            className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-start text-[15px] text-ink hover:bg-background"
          >
            <LogOut aria-hidden="true" className="size-5 text-olive-ink rtl:-scale-x-100" />
            {t("leave")}
          </button>
        </div>
      )}

      {confirming && <LeaveCircleDialog slug={slug} stayOn={stayOn} onClose={() => setConfirming(false)} />}
    </div>
  );
}
