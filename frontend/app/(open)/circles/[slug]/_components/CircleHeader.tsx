import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { CircleIcon } from "@/components/circles/CircleIcon";
import { JoinCircleButton } from "@/components/circles/JoinCircleButton";
import { MemberCount } from "@/components/circles/MemberCount";
import { MembershipMenu } from "@/components/circles/MembershipMenu";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { DirectionalArrow } from "@/components/ui/DirectionalArrow";
import { circleArt } from "@/lib/circles";
import { routes } from "@/lib/routes";
import type { Circle, CircleTab } from "@/types/circle";
import type { Viewer } from "./viewer";

export async function CircleHeader({ circle, viewer, tab }: { circle: Circle; viewer: Viewer; tab: CircleTab }) {
  const t = await getTranslations("circles");

  return (
    <header className="relative overflow-hidden rounded-[1.75rem] bg-surface shadow-card">
      {/* Phones: a strip across the top. Wider: the right side, fading into the card. Purely decorative. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-20 sm:inset-y-0 sm:start-auto sm:end-0 sm:h-auto sm:w-3/5 sm:[mask-image:linear-gradient(to_right,transparent,black_65%)] sm:rtl:[mask-image:linear-gradient(to_left,transparent,black_65%)]"
      >
        <Image src={circleArt(circle.slug).banner} alt="" fill sizes="(min-width: 640px) 60vw, 100vw" className="object-cover object-bottom" priority />
      </div>

      <div className="relative flex flex-col gap-5 p-5 pt-14 sm:flex-row sm:items-center sm:gap-6 sm:p-7">
        <CircleIcon slug={circle.slug} size={88} className="ring-4 ring-surface sm:size-28!" />
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <h1 className="text-3xl font-bold text-balance sm:text-4xl">{t(`items.${circle.slug}.name`)}</h1>
          <p className="text-[17px]">{t(`items.${circle.slug}.tagline`)}</p>
          <MemberCount circle={circle} />
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:self-start">
          {viewer === "visitor" && (
            <ButtonLink href={`${routes.signUp}?next=${encodeURIComponent(routes.circle(circle.slug, tab))}`} className="w-full sm:w-auto">
              {t("joinSanad")}
            </ButtonLink>
          )}
          {viewer === "signedIn" && (
            <div className="w-full sm:w-auto">
              <JoinCircleButton slug={circle.slug} variant="solid" label={t("joinCircle")} stayOn={tab} fullWidth />
            </div>
          )}
          {viewer === "member" && (
            <>
              <MembershipMenu slug={circle.slug} stayOn={tab} />
              {/* On phones the "About" cards sit below the feed; this jumps there. */}
              {tab === "posts" && (
                <a href="#about" className="inline-flex min-h-11 items-center gap-1 font-semibold text-forest underline underline-offset-4 lg:hidden">
                  {t("about")}
                  <DirectionalArrow />
                </a>
              )}
            </>
          )}
        </div>
      </div>
    </header>
  );
}
