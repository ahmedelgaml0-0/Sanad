import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { JoinCircleButton } from "@/components/circles/JoinCircleButton";
import { MemberCount } from "@/components/circles/MemberCount";
import { MembershipMenu } from "@/components/circles/MembershipMenu";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { DirectionalArrow } from "@/components/ui/DirectionalArrow";
import { circleArt, circleTint } from "@/lib/circles";
import { routes } from "@/lib/routes";
import type { Circle, CircleTab } from "@/types/circle";
import type { Viewer } from "./viewer";

export async function CircleHeader({ circle, viewer, tab }: { circle: Circle; viewer: Viewer; tab: CircleTab }) {
  const t = await getTranslations("circles");

  return (
    <header className={`relative rounded-[1.75rem] ${circleTint[circle.slug]}`}>
      <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:gap-7 sm:p-7">
        <Image src={circleArt(circle.slug).character} alt="" width={176} height={176} className="size-36 shrink-0 self-center sm:size-44" priority />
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
