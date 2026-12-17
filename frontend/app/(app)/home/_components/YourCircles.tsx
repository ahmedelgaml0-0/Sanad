import Link from "next/link";
import { BookOpen, MessagesSquare } from "lucide-react";
import { getFormatter, getTranslations } from "next-intl/server";
import { CircleIcon } from "@/components/circles/CircleIcon";
import { routes } from "@/lib/routes";
import type { Circle } from "@/types/circle";

// Where "What's new in your circles" will go once posts exist: until then, a direct way into each of your circles.
export async function YourCircles({ circles }: { circles: Circle[] }) {
  const [t, tc, format] = await Promise.all([getTranslations("app.yourCircles"), getTranslations("circles"), getFormatter()]);

  return (
    <section aria-labelledby="your-circles-title" className="flex flex-col gap-4">
      <h2 id="your-circles-title" className="font-serif text-2xl font-medium sm:text-3xl">
        {t("title")}
      </h2>
      <ul className="grid gap-4 sm:grid-cols-2">
        {circles.map((circle) => (
          <li key={circle.slug} className="flex flex-col gap-4 rounded-[1.75rem] bg-surface p-5 shadow-card">
            <Link href={routes.circle(circle.slug)} className="group flex items-center gap-4">
              <CircleIcon slug={circle.slug} size={56} />
              <span className="min-w-0">
                <span className="block text-lg font-bold text-ink group-hover:underline group-hover:underline-offset-4">{tc(`items.${circle.slug}.name`)}</span>
                <span className="text-sm text-muted">{tc("members", { count: circle.memberCount, formatted: format.number(circle.memberCount) })}</span>
              </span>
            </Link>
            <div className="flex flex-wrap gap-2">
              <Link href={routes.circle(circle.slug, "guide")} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-sage-tint px-4 text-sm font-semibold text-forest hover:bg-cream">
                <BookOpen aria-hidden="true" className="size-4" strokeWidth={1.75} />
                {t("guide")}
              </Link>
              <Link href={routes.circle(circle.slug, "posts")} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-sage-tint px-4 text-sm font-semibold text-forest hover:bg-cream">
                <MessagesSquare aria-hidden="true" className="size-4" strokeWidth={1.75} />
                {t("posts")}
              </Link>
            </div>
          </li>
        ))}
      </ul>
      <p className="px-1 text-[15px] text-muted">{t("soon")}</p>
    </section>
  );
}
