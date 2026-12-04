import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { AppShell } from "@/app/(app)/_components/AppShell";
import { AppShellFallback } from "@/app/(app)/_components/AppShellFallback";
import { PageContainer } from "@/app/(app)/_components/PageContainer";
import { getGuide } from "@/content/guides";
import { defaultLocale } from "@/i18n/config";
import { getCurrentUser } from "@/lib/api/auth.server";
import { getCircle } from "@/lib/api/circles.server";
import { isCircleSlug } from "@/lib/circles";
import { routes } from "@/lib/routes";
import type { CircleTab } from "@/types/circle";
import { PublicShell } from "../../_components/PublicShell";
import { CircleHeader } from "./_components/CircleHeader";
import { CircleTabs } from "./_components/CircleTabs";
import { GUIDE_SECTIONS, GuideView } from "./_components/GuideView";
import { GuideToc } from "./_components/GuideToc";
import { PostsPanel } from "./_components/PostsPanel";
import { viewerOf } from "./_components/viewer";

export async function generateMetadata({ params }: PageProps<"/circles/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  if (!isCircleSlug(slug)) return {};
  const t = await getTranslations("circles.items");
  // Open to search engines (unlike the signed-in app): someone searching about their condition can find the guide.
  return { title: t(`${slug}.name`), description: t(`${slug}.tagline`) };
}

// The session and the tab are per request, so the page streams inside Suspense.
export default function CirclePage(props: PageProps<"/circles/[slug]">) {
  return (
    <Suspense fallback={<AppShellFallback />}>
      <CircleScreen {...props} />
    </Suspense>
  );
}

async function CircleScreen({ params, searchParams }: PageProps<"/circles/[slug]">) {
  const [{ slug }, { tab }] = await Promise.all([params, searchParams]);
  const [circle, user] = await Promise.all([getCircle(slug), getCurrentUser()]);
  const guide = circle && getGuide(defaultLocale, circle.slug);
  if (!circle || !guide) notFound();

  const viewer = viewerOf(user, circle);
  // No tab in the URL: newcomers start with the guide, members with the posts.
  const active: CircleTab = tab === "guide" || tab === "posts" ? tab : viewer === "member" ? "posts" : "guide";
  const t = await getTranslations("circles");
  const sections = GUIDE_SECTIONS.map((id) => ({ id, label: t(`guide.sections.${id}`) }));

  const view = (
    <div className="flex flex-col gap-6 pt-4 pb-28 md:pt-10 md:pb-14">
      <CircleHeader circle={circle} viewer={viewer} tab={active} />
      <CircleTabs slug={circle.slug} active={active} postsLocked={viewer !== "member"} offset={user ? "app" : "public"}>
        {active === "guide" && (
          <div className="lg:hidden">
            <GuideToc title={t("guide.onThisPage")} sections={sections} variant="mobile" />
          </div>
        )}
      </CircleTabs>
      {active === "guide" ? <GuideView slug={circle.slug} guide={guide} viewer={viewer} /> : <PostsPanel circle={circle} viewer={viewer} />}
      <p className="pt-4 text-center text-xs text-muted italic">{t("disclaimer")}</p>
    </div>
  );

  return user ? (
    <AppShell user={user}>
      <PageContainer>{view}</PageContainer>
    </AppShell>
  ) : (
    <PublicShell returnTo={routes.circle(circle.slug, active)}>{view}</PublicShell>
  );
}
