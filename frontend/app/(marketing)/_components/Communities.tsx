import { getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/Container";
import { LeafDecor } from "@/components/ui/LeafDecor";
import type { CircleSlug } from "@/lib/circles";
import { CommunityCard } from "./CommunityCard";

// Real circles, not mock data: names come from messages and read times from the guides themselves.
// Only the choice of three and their landing illustrations live here.
const featured: { slug: CircleSlug; illustrationUrl: string }[] = [
  { slug: "chronic-pain", illustrationUrl: "/images/landing/community-chronic-pain.webp" },
  { slug: "crohns-ibd", illustrationUrl: "/images/landing/community-crohns.webp" },
  { slug: "migraine", illustrationUrl: "/images/landing/community-wellbeing.webp" },
];

export async function Communities() {
  const t = await getTranslations("landing.communities");

  return (
    <section id="circles" aria-labelledby="circles-title" className="relative overflow-x-clip py-16 md:py-24">
      {/* Mirrored images and a different arrangement from "How it works", so the two sections don't look copy-pasted. */}
      <LeafDecor variant="right" flip sway="clockwise" className="-start-6 top-2 w-32 rotate-[10deg] opacity-75" />
      <LeafDecor variant="left" flip sway="counterclockwise" className="-end-8 top-20 w-44 -rotate-[12deg] opacity-85" />

      <Container>
        <div className="mx-auto flex max-w-2xl flex-col gap-4 text-center">
          <h2 id="circles-title" className="font-serif text-4xl sm:text-5xl">
            {t("title")}
          </h2>
          <p className="text-lg">{t("subtitle")}</p>
        </div>

        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((circle) => (
            <li key={circle.slug}>
              <CommunityCard slug={circle.slug} illustrationUrl={circle.illustrationUrl} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
