import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/Container";
import { DirectionalArrow } from "@/components/ui/DirectionalArrow";
import { getFeaturedPosts } from "@/lib/api/landing";
import { routes } from "@/lib/routes";
import { PostCard } from "./PostCard";

// A taste of what circles hold: one tip, one question, one piece of research.
export async function FromCircles() {
  const t = await getTranslations("landing.posts");
  const posts = await getFeaturedPosts();

  // Nothing to preview yet (e.g. a fresh database): hide the section instead of showing an empty shell.
  if (posts.length === 0) return null;

  return (
    <section id="from-circles" aria-labelledby="from-circles-title" className="py-16 md:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-3">
            <p className="text-sm font-bold tracking-[0.14em] text-gold uppercase">{t("eyebrow")}</p>
            <h2 id="from-circles-title" className="font-serif text-4xl sm:text-5xl">
              {t("title")}
            </h2>
          </div>
          <Link href={routes.circles} className="inline-flex min-h-11 items-center gap-2 font-semibold text-ink hover:text-primary-solid">
            {t("browseAll")}
            <DirectionalArrow />
          </Link>
        </div>

        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, index) => (
            <li key={post.id} className="flex [&>article]:flex-1">
              <PostCard post={post} mirrorDecoration={index % 2 === 1} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
