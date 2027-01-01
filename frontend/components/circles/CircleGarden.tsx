import Link from "next/link";
import { getTranslations } from "next-intl/server";
import type { CircleSlug } from "@/lib/circles";
import { routes } from "@/lib/routes";
import { CirclePlant } from "./CirclePlant";

// As many as stand side by side without crowding. Pages link to the full list for the rest.
const MAX_PLANTS = 8;

// The hill is lower at its ends, so a plant's height follows where it stands, not which plant it is.
const liftAt = (i: number, count: number) => Math.round(6 + 22 * Math.sin((Math.PI * (i + 0.5)) / count));

// The circles as plants on one hill instead of cards in a grid. Each plant opens its circle.
export async function CircleGarden({ circles, className = "" }: { circles: CircleSlug[]; className?: string }) {
  const t = await getTranslations("circles.items");
  const plants = circles.slice(0, MAX_PLANTS);

  return (
    <div className={`overflow-x-auto ${className}`}>
      <div className="relative min-w-max px-4 pt-6 lg:min-w-0 lg:px-6">
        <svg aria-hidden="true" viewBox="0 0 1200 150" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-40 w-full lg:rounded-b-[2.5rem]">
          <path className="fill-tint-fern" d="M0 112 C 70 30, 300 22, 600 38 S 1130 6, 1200 108 V150 H0Z" />
          <path className="fill-hill" d="M0 124 C 110 66, 420 66, 640 70 S 1110 50, 1200 120 V150 H0Z" />
        </svg>

        <ul className="relative grid auto-cols-[9.5rem] grid-flow-col items-end lg:auto-cols-fr">
          {plants.map((slug, i) => (
            <li key={slug}>
              <Link href={routes.circle(slug)} className="group flex flex-col items-center text-center">
                <span className="block w-full max-w-52" style={{ marginBottom: liftAt(i, plants.length) }}>
                  <CirclePlant slug={slug} />
                </span>
                {/* Room for a long name and its line, so neither pushes a plant higher than the others. */}
                <span className="flex min-h-24 flex-col items-center gap-0.5 px-1">
                  <span className="text-[15px] leading-snug font-semibold text-ink group-hover:underline group-hover:underline-offset-4 sm:text-base sm:leading-snug">
                    {t(`${slug}.name`)}
                  </span>
                  {/* Says in words what the plant acts out. Always there on touch screens, which can't point at it. */}
                  <span className="text-sm leading-snug text-balance text-ink transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:hover)]:opacity-0">
                    {t(`${slug}.tagline`)}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
