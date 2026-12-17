import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { CircleIcon } from "@/components/circles/CircleIcon";
import { getGuide, readMinutes } from "@/content/guides";
import { defaultLocale } from "@/i18n/config";
import type { CircleSlug } from "@/lib/circles";
import { routes } from "@/lib/routes";

const DAY_MS = 86_400_000;

// The guides of your circles, plus one "living with it" tip from them. The tip changes once a day:
// something new to notice when you do drop by, without inventing a reason to drop by.
export async function YourGuides({ slugs, now }: { slugs: CircleSlug[]; now: Date }) {
  const t = await getTranslations("app.guides");
  const guides = slugs.flatMap((slug) => {
    const guide = getGuide(defaultLocale, slug);
    return guide ? [{ slug, guide }] : [];
  });
  if (guides.length === 0) return null;

  const tips = guides.flatMap(({ guide }) => guide.dailyLife);
  const tip = tips[Math.floor(now.getTime() / DAY_MS) % tips.length];

  return (
    <section aria-labelledby="guides-title" className="flex flex-col gap-4 rounded-[1.75rem] bg-surface p-5 shadow-card">
      <h2 id="guides-title" className="text-lg font-bold">
        {t("title")}
      </h2>
      <ul className="flex flex-col gap-3">
        {guides.map(({ slug, guide }) => (
          <li key={slug}>
            <Link href={routes.circle(slug, "guide")} className="group flex items-center gap-3">
              <CircleIcon slug={slug} size={44} />
              <span className="min-w-0">
                <span className="block font-bold text-ink group-hover:underline group-hover:underline-offset-4">{guide.title}</span>
                <span className="text-sm text-muted">{t("readTime", { minutes: readMinutes(guide) })}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {tip && (
        <p className="rounded-2xl bg-sage-tint px-4 py-3 text-sm text-ink">
          <span className="font-bold">{t("tip", { title: tip.title })}</span> {tip.text}
        </p>
      )}
    </section>
  );
}
