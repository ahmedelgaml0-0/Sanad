import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { DirectionalArrow } from "@/components/ui/DirectionalArrow";
import { circleArt, circleTint } from "@/lib/circles";
import { routes } from "@/lib/routes";
import type { Circle } from "@/types/circle";

// Two full rows on a desktop. The rest are one link away, so the posts below never sink as circles are added.
const SHOWN_ON_HOME = 8;

export async function MeetCircles({ circles, firstVisit }: { circles: Circle[]; firstVisit: boolean }) {
  const [t, tc] = await Promise.all([getTranslations("app.meet"), getTranslations("circles")]);

  return (
    <section aria-labelledby="meet-title">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
        <div>
          <h2 id="meet-title" className="font-serif text-2xl font-medium sm:text-3xl">
            {t("title")}
          </h2>
          <p className="mt-1 text-[17px]">{t(firstVisit ? "subtitleFirst" : "subtitle")}</p>
        </div>
        <Link href={routes.circles} className="inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-ink underline underline-offset-4 hover:text-forest">
          {t("all")}
          <DirectionalArrow />
        </Link>
      </div>

      <ul className="mt-4 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {circles.slice(0, SHOWN_ON_HOME).map(({ slug, joined }, i) => (
          <li key={slug}>
            <Link href={routes.circle(slug)} className={`group flex h-full flex-col items-center rounded-[1.75rem] px-3 pt-4 pb-5 text-center sm:pt-6 sm:pb-7 ${circleTint[slug]}`}>
              <span className="block size-32 sm:size-44">
                <Image
                  src={circleArt(slug).character}
                  alt=""
                  width={176}
                  height={176}
                  loading={i < 4 ? "eager" : "lazy"}
                  className="size-full origin-bottom transition-transform duration-500 group-hover:rotate-2 motion-reduce:transition-none"
                />
              </span>
              <span className="mt-3 font-serif text-xl leading-tight font-medium text-ink group-hover:underline group-hover:underline-offset-4 sm:text-2xl">
                {tc(`items.${slug}.name`)}
                {/* Next to the name, not in a corner: a corner badge would cover whatever a character has there. */}
                {joined && (
                  <>
                    {"\u00a0"}
                    <span className="ms-1 inline-grid size-5 place-items-center rounded-full bg-surface align-middle text-forest">
                      <Check aria-hidden="true" className="size-3.5" strokeWidth={3} />
                      <span className="sr-only">{t("joined")}</span>
                    </span>
                  </>
                )}
              </span>
              <span className="mt-1 text-sm leading-snug text-balance text-ink sm:text-base">{tc(`items.${slug}.tagline`)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
