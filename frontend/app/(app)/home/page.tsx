import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { wallForDay } from "@/content/posts";
import { defaultLocale } from "@/i18n/config";
import { requireUser } from "@/lib/api/auth.server";
import { listCircles } from "@/lib/api/circles.server";
import { routes } from "@/lib/routes";
import { PageContainer } from "../_components/PageContainer";
import { GardenSection } from "./_components/GardenSection";
import { HomeHero } from "./_components/HomeHero";
import { PostWall } from "./_components/PostWall";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("app");
  return { title: t("metaTitle") };
}

// Home is for what's going on: posts from your circles now, a chat beside them later.
// Browsing every circle is the Circles page's job.
export default async function HomePage() {
  const user = await requireUser();
  const [circles, t] = await Promise.all([listCircles(), getTranslations("app")]);
  const all = circles.map((circle) => circle.slug);
  const mine = circles.filter((circle) => circle.joined).map((circle) => circle.slug);
  const firstVisit = mine.length === 0;

  // Nobody's first screen should be empty: before you join anything, the posts come from every circle.
  const posts = wallForDay(defaultLocale, firstVisit ? all : mine, new Date());

  // No top padding: the hero painting already fades in from its own empty margin.
  return (
    <PageContainer className="pb-28 md:pb-14">
      <HomeHero penName={user.penName} firstVisit={firstVisit} />
      {firstVisit && <GardenSection circles={all} />}

      <section aria-labelledby="feed-title" className={firstVisit ? "mt-12" : "mt-4"}>
        {/* The greeting already says this to people who have joined a circle. */}
        <h2 id="feed-title" className={firstVisit ? "mb-5 font-serif text-2xl font-medium sm:text-3xl" : "sr-only"}>
          {t(firstVisit ? "feed.titleFirst" : "feed.title")}
        </h2>
        <PostWall posts={posts} />
      </section>

      <p className="mt-8 text-center">
        {t.rich("feed.caughtUp", {
          link: (chunks) => (
            <Link href={routes.circles} className="font-semibold text-ink underline underline-offset-4 hover:text-forest">
              {chunks}
            </Link>
          ),
        })}
      </p>
      <p className="mt-2 text-center text-sm text-muted italic">{t("disclaimer")}</p>
    </PageContainer>
  );
}
