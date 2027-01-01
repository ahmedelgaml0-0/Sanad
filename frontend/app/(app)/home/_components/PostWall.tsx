import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import type { WallPost } from "@/content/posts";
import { circleArt, circleTint } from "@/lib/circles";
import { routes } from "@/lib/routes";

const surface: Record<Exclude<WallPost["kind"], "question">, string> = { myth: "bg-surface", fact: "bg-surface", tip: "bg-cream" };
const titleSize: Record<WallPost["kind"], string> = { question: "text-[1.7rem]", myth: "text-[1.45rem] italic", fact: "text-[1.35rem]", tip: "text-[1.35rem]" };

// Posts packed into columns. The one you point at grows and the rest step back (.wall in globals.css), so a dense
// page still lets you read one thing at a time.
export async function PostWall({ posts }: { posts: WallPost[] }) {
  const [t, tc] = await Promise.all([getTranslations("app.feed"), getTranslations("circles")]);

  return (
    // Columns follow the wall's own width, not the screen's: put something beside it (the chat, later) and it adapts.
    <div className="@container">
      <ul className="wall columns-1 gap-3 @xl:columns-2 @4xl:columns-3">
        {posts.map((post) => (
          <li
            key={post.title}
            className={`wall-card relative mb-3 break-inside-avoid rounded-[1.6rem] p-6 outline-forest has-[a:focus-visible]:outline-2 ${
              post.kind === "question" ? circleTint[post.circle] : surface[post.kind]
            }`}
          >
            <p className="text-sm text-ink">
              <span className="font-bold">{tc(`items.${post.circle}.name`)}</span>
              {" · "}
              {t(`kinds.${post.kind}`)}
            </p>
            <h3 className={`mt-2.5 font-serif leading-snug font-medium text-balance text-ink ${titleSize[post.kind]}`}>
              {/* The link covers the whole card, so anywhere you click opens the guide. */}
              <Link href={routes.circle(post.circle, "guide")} className="outline-none after:absolute after:inset-0 after:rounded-[inherit]">
                {post.kind === "myth" ? t("quote", { text: post.title }) : post.title}
              </Link>
            </h3>
            <p className={`mt-2 leading-relaxed ${post.kind === "question" ? "text-[17px] text-ink" : "text-base"}`}>{post.text}</p>
            {post.kind === "question" && (
              <Image src={circleArt(post.circle).character} alt="" width={160} height={160} loading="eager" className="ms-auto -me-2 mt-1 -mb-3" />
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
