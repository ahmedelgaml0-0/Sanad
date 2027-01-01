import { getTranslations } from "next-intl/server";
import { TryDemoButton } from "@/components/TryDemoButton";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { routes } from "@/lib/routes";
import { ClosingBandScene } from "./scenes/ClosingBandScene";

export async function ClosingCta() {
  const t = await getTranslations("landing.cta");
  const tc = await getTranslations("common");

  return (
    <section aria-labelledby="cta-title" className="py-16 md:py-24">
      <Container>
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-cream/60">
          {/* Art direction: a wide painting from md up, a tall one on phones. The hidden one never downloads. */}
          <ClosingBandScene alt="" className="absolute inset-0" />

          {/* relative: paints above the art, which is positioned too. The art's pause button sits above both (z-10). */}
          <div className="relative flex flex-col items-center gap-4 px-6 pt-14 pb-40 text-center md:px-10 md:py-20">
            <h2 id="cta-title" className="font-serif text-4xl sm:text-5xl">
              {t("title")}
            </h2>
            <p className="text-lg">{t("subtitle")}</p>
            <div className="mt-3 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <ButtonLink href={routes.signUp} size="lg">
                {tc("join")}
              </ButtonLink>
              <div className="flex flex-col items-center gap-1.5">
                <TryDemoButton />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
