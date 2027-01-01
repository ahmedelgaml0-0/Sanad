import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { CircleGarden } from "@/components/circles/CircleGarden";
import { DirectionalArrow } from "@/components/ui/DirectionalArrow";
import type { CircleSlug } from "@/lib/circles";
import { routes } from "@/lib/routes";

// Only for people who haven't joined a circle: choosing one is their first step.
export async function GardenSection({ circles }: { circles: CircleSlug[] }) {
  const t = await getTranslations("app.garden");

  return (
    <section aria-labelledby="garden-title" className="mt-9 lg:mt-4">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
        <h2 id="garden-title" className="font-serif text-2xl font-medium sm:text-3xl">
          {t("title")}
        </h2>
        <Link href={routes.circles} className="inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-ink underline underline-offset-4 hover:text-forest">
          {t("all")}
          <DirectionalArrow />
        </Link>
      </div>
      {/* Phones: the hill runs to both edges of the screen and scrolls sideways. */}
      <CircleGarden circles={circles} className="-ms-(--app-gap) -me-4 sm:-me-6 md:ms-0 lg:me-0" />
    </section>
  );
}
