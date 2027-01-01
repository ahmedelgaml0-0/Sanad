import { getTranslations } from "next-intl/server";
import { Greeting } from "./Greeting";
import { HeroArt } from "./HeroArt";

// Wide screens: the greeting sits in the artwork's empty cream space. Phones and tablets: the art, then the greeting under it.
// The art's edges are the page colour exactly, so it melts into the page instead of sitting in a box.
export async function HomeHero({ penName, firstVisit }: { penName: string; firstVisit: boolean }) {
  const t = await getTranslations("app.hero");
  return (
    <div className="relative flex flex-col gap-3 lg:block">
      <HeroArt alt={t("art")} className="relative aspect-[1.86] w-full lg:aspect-[3]" />
      {/* Bottom padding lifts the centred greeting: the painting's weight is low, so true centre reads as too low. */}
      <div className="lg:absolute lg:inset-y-0 lg:start-0 lg:flex lg:w-[40%] lg:items-center lg:pb-16">
        <Greeting penName={penName} firstVisit={firstVisit} />
      </div>
    </div>
  );
}
