import type { ReactNode } from "react";
import Link from "next/link";
import { Lock } from "lucide-react";
import { getTranslations } from "next-intl/server";
import type { CircleSlug } from "@/lib/circles";
import { routes } from "@/lib/routes";
import type { CircleTab } from "@/types/circle";

type CircleTabsProps = {
  slug: CircleSlug;
  active: CircleTab;
  postsLocked: boolean;
  // Under the public header (always shown), or under the app's phone header (phones only).
  offset: "app" | "public";
  // Extra rows that stick with the tabs (the guide's "On this page" on phones).
  children?: ReactNode;
};

// Links, not buttons: each tab has its own URL, so it can be shared, bookmarked and reached with Back.
export async function CircleTabs({ slug, active, postsLocked, offset, children }: CircleTabsProps) {
  const t = await getTranslations("circles.tabs");
  const tabs: CircleTab[] = ["guide", "posts"];

  return (
    <div className={`sticky z-20 -mx-1 bg-background/95 px-1 backdrop-blur ${offset === "public" ? "top-15" : "top-15 md:top-0"}`}>
      <nav aria-label={t("label")} className="flex gap-2 border-b border-border">
        {tabs.map((tab) => (
          <Link
            key={tab}
            href={routes.circle(slug, tab)}
            scroll={false}
            aria-current={tab === active ? "page" : undefined}
            className={`-mb-px inline-flex min-h-12 items-center gap-1.5 border-b-[3px] px-4 text-[17px] transition-colors ${
              tab === active ? "border-primary-solid font-bold text-ink" : "border-transparent text-body hover:text-ink"
            }`}
          >
            {t(tab)}
            {tab === "posts" && postsLocked && (
              <>
                <Lock aria-hidden="true" className="size-4" />
                <span className="sr-only">({t("locked")})</span>
              </>
            )}
          </Link>
        ))}
      </nav>
      {children}
    </div>
  );
}
