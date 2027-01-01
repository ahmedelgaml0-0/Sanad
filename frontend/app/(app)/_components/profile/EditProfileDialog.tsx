"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { FormAlert } from "@/components/ui/FormAlert";
import { TextField } from "@/components/ui/TextField";
import { useUpdateProfile } from "@/hooks/profile/useUpdateProfile";
import { PLANT_PEOPLE, SPRIGS, type AvatarKey } from "@/lib/avatars";
import { checkPenName, PEN_NAME_MAX, type AuthErrorKey } from "@/lib/validation/auth";
import type { OwnProfile } from "@/types/profile";

const BIO_MAX = 160;
const CONDITIONS_MAX = 3;

type Problem = AuthErrorKey | "bioTooLong" | "conditionLength";

// A native <dialog> opened with showModal(): the browser traps focus inside, closes on Escape,
// and makes the page behind it inert. No focus-trap library needed.
export function EditProfileDialog({ profile, onClose }: { profile: OwnProfile; onClose: () => void }) {
  const t = useTranslations("app.profile.edit");
  const tAuth = useTranslations("auth");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { save, loading, errorKey } = useUpdateProfile();

  const [penName, setPenName] = useState(profile.penName);
  const [bio, setBio] = useState(profile.bio);
  const [conditions, setConditions] = useState(profile.conditions);
  const [draft, setDraft] = useState("");
  const [avatar, setAvatar] = useState<AvatarKey>(profile.avatar);
  const [problem, setProblem] = useState<{ field: "penName" | "bio" | "condition"; key: Problem } | null>(null);

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  function addCondition() {
    const value = draft.trim();
    if (!value) return;
    if (value.length < 2 || value.length > 30) {
      setProblem({ field: "condition", key: "conditionLength" });
      return;
    }
    if (!conditions.some((c) => c.toLowerCase() === value.toLowerCase())) setConditions([...conditions, value]);
    setDraft("");
    setProblem(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nameProblem = checkPenName(penName);
    if (nameProblem) return setProblem({ field: "penName", key: nameProblem });
    if (bio.trim().length > BIO_MAX) return setProblem({ field: "bio", key: "bioTooLong" });
    setProblem(null);
    if (await save({ penName: penName.trim(), bio: bio.trim(), conditions, avatar })) onClose();
  }

  const problemText = (field: string) =>
    problem?.field === field
      ? problem.key === "bioTooLong" || problem.key === "conditionLength"
        ? t(problem.key)
        : tAuth(`errors.${problem.key}`)
      : null;

  const avatarChoice = (key: AvatarKey, size: number) => (
    <label key={key} className="flex cursor-pointer justify-center">
      <input type="radio" name="avatar" value={key} checked={avatar === key} onChange={() => setAvatar(key)} className="peer sr-only" />
      <Avatar
        avatar={key}
        size={size}
        alt={t(`avatars.${key}`)}
        className="aspect-square h-auto! max-w-full ring-2 ring-transparent ring-offset-2 ring-offset-surface transition peer-checked:ring-primary-solid peer-focus-visible:ring-primary-solid/50"
      />
    </label>
  );

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="edit-profile-title"
      className="m-auto w-[min(36rem,calc(100%-2rem))] rounded-[1.75rem] bg-surface p-0 text-body shadow-float backdrop:bg-ink/30"
    >
      <form onSubmit={handleSubmit} noValidate className="flex max-h-[85svh] flex-col">
        <div className="flex items-center justify-between gap-4 border-b border-border px-6 py-4">
          <h2 id="edit-profile-title" className="text-xl font-bold">
            {t("title")}
          </h2>
          <button type="button" onClick={onClose} className="grid size-10 place-items-center rounded-full text-olive-ink hover:bg-background hover:text-ink">
            <X aria-hidden="true" className="size-5" />
            <span className="sr-only">{t("cancel")}</span>
          </button>
        </div>

        <div className="flex flex-col gap-6 overflow-y-auto px-6 py-5">
          {errorKey && <FormAlert>{tAuth(`errors.${errorKey}`)}</FormAlert>}

          <fieldset>
            <legend className="mb-3 text-sm font-bold text-ink">{t("avatar")}</legend>
            <div className="grid grid-cols-4 gap-3">{PLANT_PEOPLE.map((key) => avatarChoice(key, 88))}</div>
            <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-8">{SPRIGS.map((key) => avatarChoice(key, 44))}</div>
            {/* The radio already says this to screen readers. */}
            <p aria-hidden="true" className="mt-3 text-center text-sm text-muted">
              {t(`avatars.${avatar}`)}
            </p>
          </fieldset>

          <TextField
            id="edit-penName"
            label={t("penName")}
            value={penName}
            onChange={(e) => setPenName(e.target.value)}
            maxLength={PEN_NAME_MAX}
            error={problemText("penName")}
            autoComplete="nickname"
            required
          />

          <div className="flex flex-col gap-1.5">
            <label htmlFor="edit-bio" className="text-sm font-bold text-ink">
              {t("bio")}
            </label>
            <textarea
              id="edit-bio"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={3}
              placeholder={t("bioPlaceholder")}
              aria-describedby="edit-bio-hint"
              aria-invalid={problem?.field === "bio" || undefined}
              className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-base text-ink placeholder:text-muted"
            />
            <p id="edit-bio-hint" className={`text-end text-sm ${bio.trim().length > BIO_MAX ? "text-danger" : "text-muted"}`}>
              {problemText("bio") ?? t("bioHint", { count: bio.trim().length })}
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="edit-condition" className="text-sm font-bold text-ink">
              {t("conditions")}
            </label>
            <p id="edit-condition-hint" className="text-sm text-muted">
              {t("conditionsHint")}
            </p>
            {conditions.length > 0 && (
              <ul className="flex flex-wrap gap-2">
                {conditions.map((condition) => (
                  <li key={condition} className="flex items-center gap-1 rounded-full bg-sage-tint py-1 ps-3.5 pe-1 text-[15px] text-ink">
                    {condition}
                    <button
                      type="button"
                      onClick={() => setConditions(conditions.filter((c) => c !== condition))}
                      className="grid size-7 place-items-center rounded-full hover:bg-cream"
                    >
                      <X aria-hidden="true" className="size-3.5" />
                      <span className="sr-only">{t("removeCondition", { name: condition })}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {conditions.length < CONDITIONS_MAX && (
              <div className="flex gap-2">
                <input
                  id="edit-condition"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  // Enter adds the tag instead of submitting the whole form.
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addCondition();
                    }
                  }}
                  maxLength={30}
                  placeholder={t("conditionPlaceholder")}
                  aria-describedby="edit-condition-hint"
                  className="h-11 min-w-0 flex-1 rounded-xl border border-border bg-background px-4 text-base text-ink placeholder:text-muted"
                />
                <Button type="button" variant="secondary" onClick={addCondition}>
                  {t("addCondition")}
                </Button>
              </div>
            )}
            {problemText("condition") && <p className="text-sm text-danger">{problemText("condition")}</p>}
          </div>
        </div>

        <div className="flex justify-end gap-3 border-t border-border px-6 py-4">
          <Button type="button" variant="ghost" onClick={onClose}>
            {t("cancel")}
          </Button>
          <Button type="submit" loading={loading} loadingLabel={t("saving")}>
            {t("save")}
          </Button>
        </div>
      </form>
    </dialog>
  );
}
