import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { requireUser } from "@/lib/api/auth.server";
import { listCircles } from "@/lib/api/circles.server";
import { PageContainer } from "../_components/PageContainer";
import { DiscoverCircles } from "./_components/DiscoverCircles";
import { FirstVisit } from "./_components/FirstVisit";
import { HomeHero } from "./_components/HomeHero";
import { YourCircles } from "./_components/YourCircles";
import { YourGuides } from "./_components/YourGuides";

const SUGGESTIONS = 3;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("app");
  return { title: t("metaTitle") };
}

// A help desk, not a feed: you come with a need, get it met, and leave. The page is finite on purpose.
export default async function HomePage() {
  // The session is read first; that makes this page per-request, so "now" is the request's time, not build time.
  const user = await requireUser();
  const now = new Date();
  const [circles, t] = await Promise.all([listCircles(), getTranslations("app")]);
  const mine = circles.filter((circle) => circle.joined);
  const others = circles.filter((circle) => !circle.joined);
  const firstVisit = mine.length === 0;

  return (
    <PageContainer className="flex flex-col gap-8 pt-4 pb-28 md:pt-8 md:pb-14 lg:gap-6">
      <HomeHero penName={user.penName} firstVisit={firstVisit} />

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-10 xl:grid-cols-[minmax(0,1fr)_22rem]">
        {/* No circles yet: everything is about finding yours. Later, the "From your circles" feed replaces YourCircles. */}
        <div className="min-w-0">{firstVisit ? <FirstVisit circles={circles} /> : <YourCircles circles={mine} />}</div>

        {/* On phones this column follows the main one instead of disappearing: the guides are tools, not extras. */}
        <aside className="flex flex-col gap-5">
          {firstVisit ? (
            <section aria-labelledby="how-title" className="rounded-[1.75rem] bg-sage-tint p-5">
              <h2 id="how-title" className="text-lg font-bold">
                {t("firstVisit.howTitle")}
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-ink">{t("firstVisit.howBody")}</p>
            </section>
          ) : (
            <>
              <YourGuides slugs={mine.map((circle) => circle.slug)} now={now} />
              <DiscoverCircles circles={others.slice(0, SUGGESTIONS)} />
            </>
          )}
          <p className="px-1 text-xs text-muted italic">{t("disclaimer")}</p>
        </aside>
      </div>
    </PageContainer>
  );
}
