import Link from "next/link";
import { getFormatter, getTranslations } from "next-intl/server";
import { CircleIcon } from "@/components/circles/CircleIcon";
import { JoinCircleButton } from "@/components/circles/JoinCircleButton";
import { DirectionalArrow } from "@/components/ui/DirectionalArrow";
import { getGuide, readMinutes } from "@/content/guides";
import { defaultLocale } from "@/i18n/config";
import { routes } from "@/lib/routes";
import type { Circle } from "@/types/circle";

const STEPS = ["understand", "learn", "ask"] as const;

// Home before you've joined anything: the first screen after signing up, so its only job is getting you to a circle.
// Each card offers the guide first (no commitment) and joining second.
export async function FirstVisit({ circles }: { circles: Circle[] }) {
  const [t, tSteps, tc, format] = await Promise.all([
    getTranslations("app.firstVisit"),
    getTranslations("landing.howItWorks"),
    getTranslations("circles"),
    getFormatter(),
  ]);

  return (
    <div className="flex flex-col gap-6">
      {/* The journey, with step 1 marked as where you are. */}
      <ol aria-label={t("stepsLabel")} className="flex flex-wrap gap-2.5">
        {STEPS.map((step, i) => (
          <li key={step} aria-current={i === 0 ? "step" : undefined} className={`flex items-center gap-2.5 rounded-full py-1.5 ps-1.5 pe-4 text-sm text-ink ${i === 0 ? "bg-sage-tint" : "bg-surface"}`}>
            <span className={`grid size-7 place-items-center rounded-full text-xs font-bold ${i === 0 ? "bg-primary-solid text-on-solid" : "bg-border text-ink"}`}>{i + 1}</span>
            {tSteps(`${step}.title`)}
          </li>
        ))}
      </ol>

      <ul className="grid gap-4 sm:grid-cols-2">
        {circles.map((circle) => {
          const guide = getGuide(defaultLocale, circle.slug);
          return (
            <li key={circle.slug} className="flex flex-col gap-3 rounded-[1.75rem] bg-surface p-5 shadow-card sm:p-6">
              <div className="flex items-center gap-4">
                <CircleIcon slug={circle.slug} size={56} />
                <h2 className="font-serif text-2xl font-medium">{tc(`items.${circle.slug}.name`)}</h2>
              </div>
              <p className="text-[15px]">{tc(`items.${circle.slug}.tagline`)}</p>
              <p className="text-sm text-muted">
                {guide && `${t("guideLength", { minutes: readMinutes(guide) })} · `}
                {tc("members", { count: circle.memberCount, formatted: format.number(circle.memberCount) })}
              </p>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-1">
                <Link href={routes.circle(circle.slug, "guide")} className="inline-flex min-h-11 items-center gap-1 font-semibold text-ink underline underline-offset-4 hover:text-primary-solid">
                  {t("readGuide")}
                  <DirectionalArrow />
                </Link>
                <JoinCircleButton slug={circle.slug} variant="solid" />
              </div>
            </li>
          );
        })}
      </ul>

      <p className="px-1 text-[15px] text-muted">{t("afterJoining")}</p>
    </div>
  );
}
