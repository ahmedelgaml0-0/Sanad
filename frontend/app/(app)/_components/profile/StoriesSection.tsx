import Image from "next/image";
import { getTranslations } from "next-intl/server";

// Stories have no backend yet, so this is the empty state for now; the feed's story card goes here later.
export async function StoriesSection({ name, own }: { name: string; own: boolean }) {
  const t = await getTranslations("app.profile.stories");

  return (
    <section aria-labelledby="stories-title" className="flex flex-col gap-4 pt-3">
      <h2 id="stories-title" className="px-1 text-2xl font-bold">
        {own ? t("own") : t("other", { name })}
      </h2>
      <div className="flex flex-col items-center gap-4 py-10 text-center">
        <Image src="/images/avatars/sprout.webp" alt="" width={112} height={112} className="opacity-90" />
        <p className="text-lg">{own ? t("emptyOwn") : t("emptyOther", { name })}</p>
      </div>
    </section>
  );
}
