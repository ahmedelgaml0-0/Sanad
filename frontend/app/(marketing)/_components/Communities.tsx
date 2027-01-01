import { getTranslations } from "next-intl/server";
import { CircleGarden } from "@/components/circles/CircleGarden";
import { Container } from "@/components/ui/Container";
import { LeafDecor } from "@/components/ui/LeafDecor";
import { CIRCLE_SLUGS } from "@/lib/circles";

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

        {/* The guides are open to everyone, so every plant leads somewhere without an account. */}
        <CircleGarden circles={[...CIRCLE_SLUGS]} className="-mx-5 mt-8 sm:-mx-8 lg:mx-0" />
      </Container>
    </section>
  );
}
