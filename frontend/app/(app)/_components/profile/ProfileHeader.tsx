import { getFormatter, getTranslations } from "next-intl/server";
import { Avatar } from "@/components/ui/Avatar";
import { avatarSrc } from "@/lib/avatars";
import type { OwnProfile, PublicProfile } from "@/types/profile";
import { EditProfileButton } from "./EditProfileButton";

// One header for both views: the edit button and the empty-bio prompt only exist on your own profile.
export async function ProfileHeader({ profile }: { profile: PublicProfile | OwnProfile }) {
  const [t, format] = await Promise.all([getTranslations("app.profile"), getFormatter()]);
  const own = "showCircles" in profile ? profile : null;

  return (
    <section aria-labelledby="profile-name" className="rounded-[1.75rem] bg-surface p-5 shadow-card sm:p-7">
      {/* Phones: avatar and name side by side, bio full width below. Wider: everything beside the avatar. */}
      <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-4 sm:items-start sm:gap-x-7">
        <Avatar name={profile.penName} src={avatarSrc(profile.avatar)} size={76} className="sm:row-span-2 sm:size-32!" />

        <div className="flex min-w-0 items-start justify-between gap-3">
          <div className="min-w-0">
            <h1 id="profile-name" className="font-serif text-4xl leading-tight wrap-break-word sm:text-5xl">
              {profile.penName}
            </h1>
            <p className="mt-1 text-[15px]">
              {t("joined", { date: format.dateTime(new Date(profile.joinedAt), { month: "long", year: "numeric" }) })}
            </p>
          </div>
          {/* Phones: there's no room beside the name, so the button gets its own row at the bottom instead. */}
          {own && (
            <div className="hidden sm:block">
              <EditProfileButton profile={own} />
            </div>
          )}
        </div>

        <div className="col-span-2 flex flex-col gap-3 sm:col-span-1 sm:col-start-2">
          {profile.bio ? (
            <p className="text-[17px] leading-relaxed text-ink">{profile.bio}</p>
          ) : (
            own && (
              <p className="text-[17px]">
                {t("noBio")}{" "}
                <EditProfileButton profile={own} variant="link" label={t("addBio")} />
              </p>
            )
          )}
          {profile.conditions.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="me-1 text-[15px]">{t("livingWith")}</span>
              <ul className="contents">
                {profile.conditions.map((condition) => (
                  <li key={condition} className="rounded-full bg-sage-tint px-3.5 py-1 text-[15px] text-ink">
                    {condition}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {own && (
            <div className="sm:hidden">
              <EditProfileButton profile={own} fullWidth />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
