import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Leaf } from "lucide-react";
import { getFormatter, getTranslations } from "next-intl/server";
import { Avatar } from "@/components/ui/Avatar";
import { postTypeStyles } from "@/lib/postTypes";
import { routes } from "@/lib/routes";
import type { PostPreview } from "@/types/post";
import storyStrip from "@/public/images/landing/story-strip.webp";

type PostCardProps = {
  post: PostPreview;
  // Alternates the decorative strip's direction so neighbouring cards don't look identical.
  mirrorDecoration?: boolean;
};

export async function PostCard({ post, mirrorDecoration = false }: PostCardProps) {
  const [t, tc, format] = await Promise.all([getTranslations("landing.posts"), getTranslations("circles"), getFormatter()]);
  const source = post.sourceUrl ? new URL(post.sourceUrl).hostname.replace(/^www\./, "") : null;

  return (
    <article className="relative flex flex-col overflow-hidden rounded-3xl border border-border bg-surface transition-shadow focus-within:shadow-lg hover:shadow-lg hover:shadow-ink/5">
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex items-center gap-3">
          <Avatar name={post.author.penName} src={post.author.avatarUrl} size={44} />
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="font-bold text-ink">{post.author.penName}</span>
            <span className="truncate text-sm text-muted">{tc(`items.${post.circle}.name`)}</span>
          </div>
          <span className={`shrink-0 rounded-full px-3 py-1 text-sm font-semibold ${postTypeStyles[post.type]}`}>{t(`types.${post.type}`)}</span>
        </div>

        <h3 className="font-serif text-2xl leading-snug">
          {/* Stretched over the whole card. Posts have no page of their own yet, so it opens the circle's posts. */}
          <Link href={routes.circle(post.circle, "posts")} className="after:absolute after:inset-0 after:content-['']">
            {post.title}
          </Link>
        </h3>

        <p className="leading-relaxed">{post.excerpt}</p>

        {/* Above the card's link layer (z-10) so the source opens itself, not the circle. */}
        {post.sourceUrl && source && (
          <a
            href={post.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-forest underline underline-offset-4 hover:text-ink"
          >
            <ExternalLink aria-hidden="true" className="size-4" />
            {t("source", { site: source })}
          </a>
        )}
      </div>

      {/* Every card gets the strip: it's part of the landing page's look, not something the post data decides. */}
      <Image
        src={storyStrip}
        alt=""
        aria-hidden="true"
        sizes="(min-width: 768px) 33vw, 100vw"
        className={`mt-auto h-auto w-full ${mirrorDecoration ? "-scale-x-100" : ""}`}
      />

      <div className="relative -mt-12 flex px-6 pb-6">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-sage px-4 py-1.5 text-sm font-semibold text-on-solid">
          <Leaf aria-hidden="true" className="size-4" />
          {t("helpful", { formatted: format.number(post.helpfulCount) })}
        </span>
      </div>
    </article>
  );
}
