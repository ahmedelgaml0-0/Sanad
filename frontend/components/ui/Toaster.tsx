"use client";

import { useEffect, useSyncExternalStore } from "react";
import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import { LogoMark } from "@/components/ui/Logo";
import { currentToast, dismissToast, subscribeToasts } from "@/lib/toast";

const VISIBLE_MS = 5000;

// role="status" makes screen readers announce the message without moving focus.
export function Toaster() {
  const t = useTranslations("common");
  const toast = useSyncExternalStore(subscribeToasts, currentToast, () => null);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => dismissToast(toast.id), VISIBLE_MS);
    return () => clearTimeout(timer);
  }, [toast]);

  return (
    <div role="status" className="pointer-events-none fixed inset-x-4 bottom-24 z-50 flex justify-center md:inset-x-auto md:end-6 md:bottom-6">
      {toast && (
        <div className="pointer-events-auto flex items-center gap-3 rounded-2xl bg-sage-tint py-3 ps-4 pe-2 text-[15px] font-semibold text-ink shadow-float">
          <LogoMark className="h-5 w-4 shrink-0" />
          {toast.message}
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            className="grid size-9 place-items-center rounded-full text-olive-ink hover:bg-surface hover:text-ink"
          >
            <X aria-hidden="true" className="size-4" />
            <span className="sr-only">{t("dismiss")}</span>
          </button>
        </div>
      )}
    </div>
  );
}
