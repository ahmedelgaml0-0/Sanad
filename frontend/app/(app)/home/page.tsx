import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { CirclePostCard } from "@/components/circles/CirclePostCard";
import { postsFromCircles } from "@/content/posts";
import { defaultLocale } from "@/i18n/config";
import { requireUser } from "@/lib/api/auth.server";
import { listCircles } from "@/lib/api/circles.server";
import { PageContainer } from "../_components/PageContainer";
import { HomeHero } from "./_components/HomeHero";
import { MeetCircles } from "./_components/MeetCircles";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("app");
  return { title: t("metaTitle") };
}

// What the circles have to say, with an end to it: useful, finite, and not a social feed.
export default async function HomePage() {
  const user = await requireUser();
  const [circles, t] = await Promise.all([listCircles(), getTranslations("app")]);
  const mine = circles.filter((circle) => circle.joined);
  const firstVisit = mine.length === 0;
  // Nobody's first screen should be empty: before you join anything, the posts come from every circle.
  const slugs = (firstVisit ? circles : mine).map((circle) => circle.slug);
  const posts = postsFromCircles(defaultLocale, slugs);

  // No top padding: the hero painting already fades in from its own empty margin.
  return (
    <PageContainer className="flex flex-col gap-6 pb-28 md:pb-14 lg:gap-4">
      <HomeHero penName={user.penName} firstVisit={firstVisit} />
      <MeetCircles circles={circles} firstVisit={firstVisit} />

      <section aria-labelledby="feed-title" className="mt-4 lg:mt-8">
        <h2 id="feed-title" className="font-serif text-2xl font-medium sm:text-3xl">
          {t(firstVisit ? "feed.all" : "feed.yours")}
        </h2>
        <p className="mt-1 text-[17px]">{t("feed.subtitle")}</p>
        {/* A question takes two columns, a fact or tip one; "dense" lets the small ones fill the gaps. */}
        <ul className="mt-5 grid gap-5 sm:grid-flow-dense sm:grid-cols-2 lg:grid-cols-4">
          {posts.map((post) => (
            <li key={`${post.circle}-${post.title}`} className={post.kind === "question" ? "sm:col-span-2" : ""}>
              <CirclePostCard post={post} />
            </li>
          ))}
        </ul>
        <p className="mt-8 text-center">{t("feed.caughtUp")}</p>
        <p className="mt-1 text-center text-sm text-muted italic">{t("disclaimer")}</p>
      </section>
    </PageContainer>
  );
}
