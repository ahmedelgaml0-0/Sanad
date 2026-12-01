"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import type { OwnProfile } from "@/types/profile";
import { EditProfileDialog } from "./EditProfileDialog";

type EditProfileButtonProps = {
  profile: OwnProfile;
  variant?: "button" | "link";
  label?: string;
  fullWidth?: boolean;
};

// The dialog is only mounted while open, so each opening starts from the saved profile, not from abandoned edits.
export function EditProfileButton({ profile, variant = "button", label, fullWidth = false }: EditProfileButtonProps) {
  const t = useTranslations("app.profile");
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={
          variant === "link"
            ? "font-semibold text-forest underline underline-offset-4 hover:text-primary-solid"
            : `inline-flex min-h-11 shrink-0 items-center justify-center rounded-full border border-border px-5 text-[15px] font-semibold text-ink transition-colors hover:border-olive-ink ${fullWidth ? "w-full" : ""}`
        }
      >
        {label ?? t("editProfile")}
      </button>
      {open && <EditProfileDialog profile={profile} onClose={() => setOpen(false)} />}
    </>
  );
}
