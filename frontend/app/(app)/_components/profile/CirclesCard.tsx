import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { CircleIcon } from "@/components/circles/CircleIcon";
import { routes } from "@/lib/routes";
import type { CircleChip } from "@/types/profile";
import { CirclesVisibilitySwitch } from "./CirclesVisibilitySwitch";

type CirclesCardProps = {
  circles: CircleChip[];
  name: string;
  // Present only on your own profile.
  showCircles?: boolean;
};

export async function CirclesCard({ circles, name, showCircles }: CirclesCardProps) {
  const [t, tc] = await Promise.all([getTranslations("app.profile.circles"), getTranslations("circles")]);
  const own = showCircles !== undefined;

  return (
    <section aria-labelledby="circles-title" className="rounded-[1.75rem] bg-surface p-5 shadow-card sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="circles-title" className="text-xl font-bold">
          {own ? t("own") : t("other")}
        </h2>
        {/* The switch only makes sense once there's something to show or hide. */}
        {own && circles.length > 0 && <CirclesVisibilitySwitch initiallyOn={showCircles} label={t("visible")} />}
      </div>

      {circles.length > 0 ? (
        <ul className="mt-4 flex flex-wrap gap-3">
          {circles.map((circle) => (
            <li key={circle.slug}>
              <Link href={routes.circle(circle.slug)} className="inline-flex min-h-11 items-center gap-2.5 rounded-full bg-cream ps-1.5 pe-5 text-[15px] text-ink hover:bg-sage-tint">
                <CircleIcon slug={circle.slug} size={32} />
                {tc(`items.${circle.slug}.name`)}
              </Link>
            </li>
          ))}
        </ul>
      ) : own ? (
        <div className="mt-3 flex flex-col items-start gap-4">
          <p className="text-[17px]">{t("emptyOwn")}</p>
          <Link href={routes.circles} className="inline-flex min-h-11 items-center rounded-full bg-sage-tint px-6 font-bold text-forest hover:bg-cream">
            {t("discover")}
          </Link>
        </div>
      ) : (
        <p className="mt-3 text-[17px]">{t("emptyOther", { name })}</p>
      )}
    </section>
  );
}
