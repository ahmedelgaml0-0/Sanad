import { getTranslations } from "next-intl/server";
import { CirclePostCard } from "@/components/circles/CirclePostCard";
import { Container } from "@/components/ui/Container";
import { postsOf } from "@/content/posts";
import type { CirclePostKind } from "@/content/posts/types";
import { defaultLocale } from "@/i18n/config";
import type { CircleSlug } from "@/lib/circles";

// One of each kind, from three circles, chosen for how often people get them wrong.
const featured: { circle: CircleSlug; kind: CirclePostKind }[] = [
  { circle: "endometriosis", kind: "question" },
  { circle: "piles-fissures", kind: "fact" },
  { circle: "chronic-fatigue", kind: "tip" },
];

// A taste of what circles publish: the same posts members see.
export async function FromCircles() {
  const t = await getTranslations("landing.posts");
  const posts = featured.flatMap(({ circle, kind }) => postsOf(defaultLocale, circle).filter((post) => post.kind === kind));

  return (
    <section id="from-circles" aria-labelledby="from-circles-title" className="py-16 md:py-24">
      <Container>
        <h2 id="from-circles-title" className="font-serif text-4xl text-balance sm:text-5xl">
          {t("title")}
        </h2>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {posts.map((post) => (
            <li key={post.title} className={post.kind === "question" ? "sm:col-span-2" : ""}>
              <CirclePostCard post={post} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
