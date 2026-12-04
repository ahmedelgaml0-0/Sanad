"use client";

import { useTranslations } from "next-intl";
import { useMembership } from "@/hooks/circles/useMembership";
import type { CircleSlug } from "@/lib/circles";
import type { CircleTab } from "@/types/circle";

type JoinCircleButtonProps = {
  slug: CircleSlug;
  // Where joining is the page's main action (a circle's header) it's solid; on cards and lists it's outlined.
  variant?: "solid" | "outline";
  label?: string;
  stayOn?: CircleTab;
  fullWidth?: boolean;
};

export function JoinCircleButton({ slug, variant = "outline", label, stayOn, fullWidth = false }: JoinCircleButtonProps) {
  const t = useTranslations("circles");
  const name = t(`items.${slug}.name`);
  const { join, loading, errorKey } = useMembership({ slug, stayOn });

  const look =
    variant === "solid"
      ? "bg-primary-solid px-6 text-on-solid hover:bg-primary-hover"
      : "border border-ink/50 px-5 text-ink hover:border-ink hover:bg-surface";

  return (
    <div className={`relative flex flex-col items-stretch gap-1 ${fullWidth ? "w-full" : ""}`}>
      <button
        type="button"
        onClick={() => join(t("joinedToast", { name }))}
        disabled={loading}
        // The visible label is just "Join" on cards; the accessible name says which circle.
        aria-label={label ? undefined : `${t("join")}: ${name}`}
        className={`inline-flex min-h-11 items-center justify-center rounded-full text-[15px] font-semibold transition-colors disabled:opacity-60 ${look}`}
      >
        {loading ? t("joining") : (label ?? t("join"))}
      </button>
      {errorKey && (
        <p role="alert" className="text-sm text-danger">
          {t("error")}
        </p>
      )}
    </div>
  );
}
