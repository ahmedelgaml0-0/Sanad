import Link from "next/link";
import { BookOpen } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { CirclePostCard } from "@/components/circles/CirclePostCard";
import { MemberCount } from "@/components/circles/MemberCount";
import { DirectionalArrow } from "@/components/ui/DirectionalArrow";
import { postsOf } from "@/content/posts";
import { defaultLocale } from "@/i18n/config";
import { routes } from "@/lib/routes";
import type { Circle } from "@/types/circle";

// What the circle has published, with its details beside it. Open to everyone, like the guide: we write both.
export async function PostsPanel({ circle }: { circle: Circle }) {
  const t = await getTranslations("circles.tabs");

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
      <section aria-labelledby="posts-title" className="min-w-0">
        {/* The tab already says "Posts" on screen. */}
        <h2 id="posts-title" className="sr-only">
          {t("posts")}
        </h2>
        <ul className="grid gap-5 sm:grid-flow-dense sm:grid-cols-2">
          {postsOf(defaultLocale, circle.slug).map((post) => (
            <li key={post.title} className={post.kind === "question" ? "sm:col-span-2" : ""}>
              <CirclePostCard post={post} />
            </li>
          ))}
        </ul>
      </section>
      <CircleAside circle={circle} />
    </div>
  );
}

async function CircleAside({ circle }: { circle: Circle }) {
  const [t, tg] = await Promise.all([getTranslations("circles"), getTranslations("circles.guide.sections")]);
  const card = "rounded-[1.5rem] bg-surface p-5 shadow-card";
  const guideLinks = ["experiences", "dailyLife", "doctor"] as const;

  return (
    // id="about": the header's "About" link on phones jumps here.
    <aside id="about" className="flex scroll-mt-32 flex-col gap-4">
      <section className={card}>
        <h2 className="text-xl font-bold">{t("aside.aboutTitle")}</h2>
        <p className="mt-2 text-[15px]">{t(`items.${circle.slug}.about`)}</p>
        <div className="mt-3 empty:hidden">
          <MemberCount circle={{ memberCount: circle.memberCount, members: [] }} />
        </div>
        <Link href={routes.circle(circle.slug, "guide")} scroll={false} className="mt-3 inline-flex items-center gap-1 font-semibold text-forest underline underline-offset-4">
          {t("aside.readGuide")}
          <DirectionalArrow />
        </Link>
      </section>

      <section className={card}>
        <h2 className="text-xl font-bold">{t("aside.fromGuide")}</h2>
        <ul className="mt-3 flex flex-col gap-2 text-[15px]">
          {guideLinks.map((id) => (
            <li key={id}>
              <Link href={`${routes.circle(circle.slug, "guide")}#${id}`} className="inline-flex items-center gap-3 text-forest underline underline-offset-4 hover:text-ink">
                <BookOpen aria-hidden="true" className="size-5 shrink-0" strokeWidth={1.5} />
                {tg(id)}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
}
