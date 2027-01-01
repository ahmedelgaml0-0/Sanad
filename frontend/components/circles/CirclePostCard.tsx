import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { DirectionalArrow } from "@/components/ui/DirectionalArrow";
import type { CirclePost } from "@/content/posts/types";
import { circleArt, circleTint, type CircleSlug } from "@/lib/circles";
import { routes } from "@/lib/routes";
import { CircleIcon } from "./CircleIcon";

// A post speaks for its circle, not for a person: no author, likes or replies.
// Questions are the big ones, in the circle's colour with its character; facts and tips are small cards between them.
export async function CirclePostCard({ post }: { post: CirclePost & { circle: CircleSlug } }) {
  const [t, tc] = await Promise.all([getTranslations("app.feed"), getTranslations("circles")]);
  const isQuestion = post.kind === "question";
  const circleName = tc(`items.${post.circle}.name`);

  return (
    <article className={`@container relative flex h-full flex-col overflow-hidden rounded-[1.75rem] p-5 sm:p-6 ${isQuestion ? `sm:p-8 ${circleTint[post.circle]}` : "bg-surface shadow-card"}`}>
      {isQuestion && (
        <Image src={circleArt(post.circle).character} alt="" width={176} height={176} className="pointer-events-none absolute end-2 bottom-2 size-28 sm:end-4 sm:bottom-4 sm:size-40" />
      )}

      <header className="flex items-center gap-3">
        {!isQuestion && (
          <CircleIcon slug={post.circle} size={48} />
        )}
        <p className="text-[15px] leading-snug">
          <span className="block font-bold text-ink">{t(`kinds.${post.kind}`)}</span>
          <span className={isQuestion ? "text-ink" : "text-muted"}>{circleName}</span>
        </p>
      </header>

      <div className="relative">
        {/* A wide card is short, so its title makes room for the character too; that depends on the card, not the screen. */}
        <h3 className={`mt-4 font-serif leading-snug font-medium ${isQuestion ? "text-2xl sm:text-[1.75rem] @lg:pe-40" : "text-xl"}`}>{post.title}</h3>
        <p className={`mt-2 leading-relaxed ${isQuestion ? "text-[17px] text-ink sm:pe-40" : "text-base"}`}>{post.text}</p>
      </div>

      {/* On phones the extra space above the link is where the character stands, clear of the text. */}
      <div className={`relative mt-auto ${isQuestion ? "pt-16 pe-28 sm:pt-3 sm:pe-40" : "pt-3"}`}>
        <Link
          href={routes.circle(post.circle, "guide")}
          aria-label={`${t("more")}: ${circleName}`}
          className="inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-ink underline underline-offset-4 hover:text-forest"
        >
          {t("more")}
          <DirectionalArrow />
        </Link>
      </div>
    </article>
  );
}
