import Link from "next/link";
import { getFormatter, getTranslations } from "next-intl/server";
import { CircleIcon } from "@/components/circles/CircleIcon";
import { JoinCircleButton } from "@/components/circles/JoinCircleButton";
import { DirectionalArrow } from "@/components/ui/DirectionalArrow";
import { routes } from "@/lib/routes";
import type { Circle } from "@/types/circle";

// Circles the person hasn't joined yet; the card disappears once they're in all of them.
export async function DiscoverCircles({ circles }: { circles: Circle[] }) {
  const [t, tc, format] = await Promise.all([getTranslations("app.discover"), getTranslations("circles"), getFormatter()]);
  if (circles.length === 0) return null;

  return (
    <section aria-labelledby="discover-title" className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between gap-4 px-1">
        <h2 id="discover-title" className="text-xl font-bold">
          {t("title")}
        </h2>
        <Link href={routes.circles} className="inline-flex items-center gap-1 text-sm font-semibold text-ink hover:text-primary-solid">
          {t("seeAll")}
          <DirectionalArrow />
        </Link>
      </div>
      <ul className="divide-y divide-border rounded-[1.75rem] bg-surface px-5 shadow-card">
        {circles.map((circle) => (
          <li key={circle.slug} className="flex items-center gap-4 py-4">
            <CircleIcon slug={circle.slug} size={48} />
            <div className="min-w-0 flex-1">
              <Link href={routes.circle(circle.slug)} className="font-bold text-ink hover:underline">
                {tc(`items.${circle.slug}.name`)}
              </Link>
              <p className="text-sm text-muted">
                {t("members", { count: circle.memberCount, formatted: format.number(circle.memberCount, { notation: "compact" }) })}
              </p>
            </div>
            <JoinCircleButton slug={circle.slug} />
          </li>
        ))}
      </ul>
    </section>
  );
}
