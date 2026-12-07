import Image from "next/image";
import Link from "next/link";
import { BookOpen } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { DirectionalArrow } from "@/components/ui/DirectionalArrow";
import { getGuide, readMinutes } from "@/content/guides";
import { defaultLocale } from "@/i18n/config";
import type { CircleSlug } from "@/lib/circles";
import { routes } from "@/lib/routes";

export async function CommunityCard({ slug, illustrationUrl }: { slug: CircleSlug; illustrationUrl: string }) {
  const [t, tc] = await Promise.all([getTranslations("landing.communities"), getTranslations("circles")]);
  const guide = getGuide(defaultLocale, slug);
  const name = tc(`items.${slug}.name`);

  return (
    <article className="relative flex h-full gap-4 rounded-3xl border border-border bg-surface p-6 transition-shadow focus-within:shadow-lg hover:shadow-lg hover:shadow-ink/5">
      <Image src={illustrationUrl} alt="" aria-hidden="true" width={84} height={108} className="h-auto w-20 shrink-0 self-center" />

      <div className="flex min-w-0 flex-col gap-2">
        <h3 className="font-serif text-2xl">{name}</h3>
        <p className="text-[15px] leading-relaxed">{tc(`items.${slug}.tagline`)}</p>

        {/* A real fact about the circle (its guide), where invented member counts used to be. */}
        {guide && (
          <p className="flex items-center gap-2 text-sm text-muted">
            <BookOpen aria-hidden="true" className="size-4" strokeWidth={1.75} />
            {t("guideLength", { minutes: readMinutes(guide) })}
          </p>
        )}

        {/* The guide is open to everyone, so this works without an account. */}
        <Link
          href={routes.circle(slug, "guide")}
          aria-label={t("readGuideLabel", { name })}
          className="mt-auto inline-flex min-h-11 items-center gap-2 font-semibold text-ink after:absolute after:inset-0 after:content-[''] hover:text-primary-solid"
        >
          {t("readGuide")}
          <DirectionalArrow />
        </Link>
      </div>
    </article>
  );
}
