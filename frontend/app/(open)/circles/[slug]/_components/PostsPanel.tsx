import Image from "next/image";
import Link from "next/link";
import { BookOpen, Leaf, Lock } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { JoinCircleButton } from "@/components/circles/JoinCircleButton";
import { MemberCount } from "@/components/circles/MemberCount";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { DirectionalArrow } from "@/components/ui/DirectionalArrow";
import { avatarSrc } from "@/lib/avatars";
import { routes } from "@/lib/routes";
import type { Circle } from "@/types/circle";
import type { Viewer } from "./viewer";

// Members: the feed (next feature) with the circle's details beside it. Everyone else: a locked door with a way in.
export async function PostsPanel({ circle, viewer }: { circle: Circle; viewer: Viewer }) {
  if (viewer !== "member") return <PostsLocked circle={circle} viewer={viewer} />;
  const t = await getTranslations("circles.posts");

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
      <div className="flex flex-col items-center gap-3 px-4 py-12 text-center">
        <Image src={avatarSrc("sprout")} alt="" width={112} height={112} className="size-28 rounded-full" />
        <h2 className="text-2xl font-bold">{t("soonTitle")}</h2>
        <p className="max-w-md text-[17px]">{t("soonBody")}</p>
      </div>
      <CircleAside circle={circle} />
    </div>
  );
}

async function PostsLocked({ circle, viewer }: { circle: Circle; viewer: Viewer }) {
  const [t, tc] = await Promise.all([getTranslations("circles.posts"), getTranslations("circles")]);

  return (
    <div className="flex flex-col items-center gap-4 px-4 py-14 text-center">
      <span className="relative grid size-28 place-items-center rounded-full bg-sage-tint">
        <Lock aria-hidden="true" className="size-12 text-ink" strokeWidth={1.5} />
        <Leaf aria-hidden="true" className="absolute -end-1 top-3 size-8 text-forest" />
      </span>
      <h2 className="text-2xl font-bold sm:text-3xl">{t("lockedTitle")}</h2>
      <p className="max-w-md text-[17px]">{t("lockedBody")}</p>
      <div className="mt-2 flex flex-col items-center gap-3">
        {viewer === "visitor" ? (
          <ButtonLink href={`${routes.signUp}?next=${encodeURIComponent(routes.circle(circle.slug, "posts"))}`} size="lg">
            {tc("public.join")}
          </ButtonLink>
        ) : (
          <JoinCircleButton slug={circle.slug} variant="solid" label={tc("joinCircle")} stayOn="posts" />
        )}
        <Link href={routes.circle(circle.slug, "guide")} scroll={false} className="inline-flex min-h-11 items-center gap-1 font-semibold text-forest underline underline-offset-4">
          {tc("aside.readGuide")}
          <DirectionalArrow />
        </Link>
      </div>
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
        <div className="mt-3">
          <MemberCount circle={{ memberCount: circle.memberCount, members: [] }} />
        </div>
        <Link href={routes.circle(circle.slug, "guide")} scroll={false} className="mt-3 inline-flex items-center gap-1 font-semibold text-forest underline underline-offset-4">
          {t("aside.readGuide")}
          <DirectionalArrow />
        </Link>
      </section>

      <section className={card}>
        <h2 className="text-xl font-bold">{t("aside.guidelinesTitle")}</h2>
        <ul className="mt-3 flex flex-col gap-2.5 text-[15px]">
          {(["kind", "experience", "private"] as const).map((key) => (
            <li key={key} className="flex items-start gap-3">
              <Leaf aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-forest" />
              {t(`aside.${key}`)}
            </li>
          ))}
        </ul>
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
