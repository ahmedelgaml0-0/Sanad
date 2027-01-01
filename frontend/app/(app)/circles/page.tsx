import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { getFormatter, getTranslations } from "next-intl/server";
import { CircleIcon } from "@/components/circles/CircleIcon";
import { JoinCircleButton } from "@/components/circles/JoinCircleButton";
import { MemberCount } from "@/components/circles/MemberCount";
import { Avatar } from "@/components/ui/Avatar";
import { listCircles } from "@/lib/api/circles.server";
import { circleArt, circleTint, showsMembers } from "@/lib/circles";
import { routes } from "@/lib/routes";
import type { Circle } from "@/types/circle";
import { PageContainer } from "../_components/PageContainer";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("circles");
  return { title: t("metaTitle") };
}

export default async function CirclesPage() {
  const [circles, t] = await Promise.all([listCircles(), getTranslations("circles")]);
  const mine = circles.filter((c) => c.joined);

  return (
    <PageContainer className="flex flex-col gap-10 pt-6 pb-28 md:pt-12 md:pb-14">
      <div>
        <h1 className="text-4xl font-bold sm:text-5xl">{t("title")}</h1>
        <p className="mt-2 text-lg">{t("subtitle")}</p>
      </div>

      <section aria-labelledby="yours-title" className="flex flex-col gap-4">
        <h2 id="yours-title" className="text-2xl font-bold">
          {t("yours")}
        </h2>
        {mine.length > 0 ? (
          // Phones: a row that scrolls sideways, so "All circles" stays close.
          <ul className="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
            {mine.map((circle) => (
              <li key={circle.slug} className="shrink-0 snap-start">
                <YourCircle circle={circle} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="flex items-center gap-4 text-[17px]">
            <Avatar avatar="sprout" size={64} />
            {t("noneYet")}
          </p>
        )}
      </section>

      <section aria-labelledby="all-title" className="flex flex-col gap-4">
        <h2 id="all-title" className="text-2xl font-bold">
          {t("all")}
        </h2>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {circles.map((circle, i) => (
            <li key={circle.slug}>
              <CircleCard circle={circle} eager={i < 3} />
            </li>
          ))}
        </ul>
      </section>

      <p className="text-center text-xs text-muted italic">{t("disclaimer")}</p>
    </PageContainer>
  );
}

async function YourCircle({ circle }: { circle: Circle }) {
  const [t, format] = await Promise.all([getTranslations("circles"), getFormatter()]);
  return (
    <Link href={routes.circle(circle.slug)} className="flex min-w-64 items-center gap-4 rounded-[1.5rem] bg-surface py-4 ps-4 pe-6 shadow-card transition-shadow hover:shadow-float">
      <CircleIcon slug={circle.slug} size={56} />
      <span>
        <span className="block font-bold text-ink">{t(`items.${circle.slug}.name`)}</span>
        <span className="text-sm text-muted">
          {showsMembers(circle.memberCount)
            ? t("members", { count: circle.memberCount, formatted: format.number(circle.memberCount) })
            : t(`items.${circle.slug}.tagline`)}
        </span>
      </span>
    </Link>
  );
}

async function CircleCard({ circle, eager }: { circle: Circle; eager: boolean }) {
  const t = await getTranslations("circles");
  const name = t(`items.${circle.slug}.name`);

  return (
    // The whole card is clickable through the title link's ::after; the Join button sits above it (z-10).
    <article className="relative flex h-full flex-col gap-3 rounded-[1.75rem] bg-surface p-3 shadow-card transition-shadow hover:shadow-float">
      <div className={`grid place-items-center rounded-2xl py-4 ${circleTint[circle.slug]}`}>
        <Image src={circleArt(circle.slug).character} alt="" width={144} height={144} loading={eager ? "eager" : "lazy"} />
      </div>
      <div className="flex flex-1 flex-col gap-1 px-2">
        <h3 className="text-2xl font-bold">
          <Link href={routes.circle(circle.slug)} className="after:absolute after:inset-0 after:rounded-[1.75rem]">
            {name}
          </Link>
        </h3>
        <p>{t(`items.${circle.slug}.tagline`)}</p>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 px-2 pb-2">
        <MemberCount circle={circle} />
        <div className="relative z-10">
          {circle.joined ? (
            <span className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-sage-tint px-5 text-[15px] font-semibold text-forest">
              {t("joined")}
              <Check aria-hidden="true" className="size-4" strokeWidth={2.25} />
            </span>
          ) : (
            <JoinCircleButton slug={circle.slug} />
          )}
        </div>
      </div>
    </article>
  );
}
