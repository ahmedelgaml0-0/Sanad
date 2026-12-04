"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useMembership } from "@/hooks/circles/useMembership";
import type { CircleSlug } from "@/lib/circles";
import type { CircleTab } from "@/types/circle";

// Native <dialog> + showModal(): focus is trapped, Escape closes it, the page behind is inert.
export function LeaveCircleDialog({ slug, stayOn, onClose }: { slug: CircleSlug; stayOn?: CircleTab; onClose: () => void }) {
  const t = useTranslations("circles");
  const tCommon = useTranslations("common");
  const name = t(`items.${slug}.name`);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { leave, loading, errorKey } = useMembership({ slug, stayOn });

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  async function confirm() {
    if (await leave(t("leftToast", { name }))) onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="leave-title"
      aria-describedby="leave-body"
      className="m-auto w-[min(28rem,calc(100%-2rem))] rounded-[1.75rem] bg-surface p-6 text-body shadow-float backdrop:bg-ink/30"
    >
      <div className="flex items-start justify-between gap-4">
        <h2 id="leave-title" className="text-xl font-bold">
          {t("leaveTitle", { name })}
        </h2>
        <button type="button" onClick={onClose} className="-me-2 -mt-1 grid size-10 shrink-0 place-items-center rounded-full text-olive-ink hover:bg-background hover:text-ink">
          <X aria-hidden="true" className="size-5" />
          <span className="sr-only">{tCommon("dismiss")}</span>
        </button>
      </div>
      <p id="leave-body" className="mt-2 text-[17px]">
        {t("leaveBody")}
      </p>
      {errorKey && (
        <p role="alert" className="mt-3 text-sm text-danger">
          {t("error")}
        </p>
      )}
      <div className="mt-6 flex justify-end gap-2">
        {/* Cancel first in the tab order and focused on open (autoFocus), so Enter never leaves by accident. */}
        <button type="button" autoFocus onClick={onClose} className="min-h-11 rounded-full px-5 font-semibold text-ink hover:bg-background">
          {t("cancel")}
        </button>
        {/* Outlined, not red: leaving is allowed and reversible, not dangerous. */}
        <button
          type="button"
          onClick={confirm}
          disabled={loading}
          className="min-h-11 rounded-full border border-ink/60 px-6 font-semibold text-ink hover:border-ink disabled:opacity-60"
        >
          {loading ? t("leaving") : t("leaveConfirm")}
        </button>
      </div>
    </dialog>
  );
}
