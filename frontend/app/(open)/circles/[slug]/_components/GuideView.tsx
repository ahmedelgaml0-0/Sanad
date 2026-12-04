import Image from "next/image";
import Link from "next/link";
import { Leaf, Lock, Sprout } from "lucide-react";
import { getFormatter, getTranslations } from "next-intl/server";
import { JoinCircleButton } from "@/components/circles/JoinCircleButton";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { DirectionalArrow } from "@/components/ui/DirectionalArrow";
import { readMinutes } from "@/content/guides";
import type { Guide } from "@/content/guides/types";
import { avatarSrc } from "@/lib/avatars";
import type { CircleSlug } from "@/lib/circles";
import { routes } from "@/lib/routes";
import { GuideToc } from "./GuideToc";
import { guideIcons } from "./guideIcons";
import type { Viewer } from "./viewer";

export const GUIDE_SECTIONS = ["whatItIs", "howItWorks", "experiences", "dailyLife", "myths", "doctor", "sources"] as const;
export type GuideSection = (typeof GUIDE_SECTIONS)[number];

// The article itself. The sticky table of contents for phones is rendered with the tabs (see the page), this one is for wide screens.
export async function GuideView({ slug, guide, viewer }: { slug: CircleSlug; guide: Guide; viewer: Viewer }) {
  const [t, format] = await Promise.all([getTranslations("circles.guide"), getFormatter()]);
  const minutes = readMinutes(guide);
  const updated = format.dateTime(new Date(guide.updatedOn), { month: "short", year: "numeric" });
  const sections = GUIDE_SECTIONS.map((id) => ({ id, label: t(`sections.${id}`) }));
  const member = viewer === "member";

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_15rem] xl:grid-cols-[minmax(0,1fr)_17rem]">
      <article className="flex max-w-[44rem] min-w-0 flex-col gap-10">
        <div className="flex flex-col gap-4">
          {!member && (
            <p className="flex items-center gap-3 rounded-2xl bg-sage-tint/70 px-4 py-3 text-[15px] text-ink">
              <Sprout aria-hidden="true" className="size-5 shrink-0 text-forest" />
              {t("welcome", { minutes })}
            </p>
          )}
          <h2 className="text-3xl font-bold text-balance sm:text-4xl">{guide.title}</h2>
          <p className="text-sm text-muted">
            {t("readTime", { minutes })} · {t("updated", { date: updated })} ·{" "}
            <a href="#sources" className="font-semibold text-forest underline underline-offset-4">
              {t("sourcesBelow")}
            </a>
          </p>
          <p className="flex items-start gap-3 rounded-2xl bg-sage-tint/70 px-4 py-3 text-[15px] text-ink">
            <Leaf aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-forest" />
            {t("disclaimer")}
          </p>
        </div>

        <Section id="whatItIs" n={1} title={t("sections.whatItIs")}>
          {guide.whatItIs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </Section>

        <Section id="howItWorks" n={2} title={t("sections.howItWorks")}>
          {guide.howItWorks.text.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          {guide.howItWorks.steps && (
            <figure className="mt-2 flex flex-col gap-3">
              {/* A real list, not a picture: screen readers read the stages in order, and the labels can be translated. */}
              <ol
                className="relative grid gap-2 before:absolute before:inset-x-[12%] before:top-8 before:h-px before:bg-olive-ink/40 sm:before:top-11"
                style={{ gridTemplateColumns: `repeat(${guide.howItWorks.steps.length}, minmax(0, 1fr))` }}
              >
                {guide.howItWorks.steps.map((step) => (
                  <li key={step.label} className="relative flex flex-col items-center gap-2 text-center">
                    <span className="grid size-16 place-items-center rounded-full bg-cream ring-4 ring-background sm:size-22">
                      <Image src={avatarSrc(step.art)} alt="" width={88} height={88} className="size-12 rounded-full sm:size-16" />
                    </span>
                    <span className="text-sm leading-tight font-semibold text-ink">{step.label}</span>
                  </li>
                ))}
              </ol>
              {guide.howItWorks.stepsNote && <figcaption className="text-center text-sm text-muted italic">{guide.howItWorks.stepsNote}</figcaption>}
            </figure>
          )}
        </Section>

        <Section id="experiences" n={3} title={t("sections.experiences")}>
          <ul className="flex flex-col gap-3">
            {guide.experiences.map((item) => {
              const Icon = guideIcons[item.icon];
              return (
                <li key={item.text} className="flex items-center gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sage-tint text-forest">
                    <Icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
                  </span>
                  {item.text}
                </li>
              );
            })}
          </ul>
        </Section>

        <Section id="dailyLife" n={4} title={t("sections.dailyLife")}>
          <ul className="grid gap-3 sm:grid-cols-2">
            {guide.dailyLife.map((tip) => {
              const Icon = guideIcons[tip.icon];
              return (
                <li key={tip.title} className="flex gap-4 rounded-2xl bg-surface p-5 shadow-card">
                  <Icon aria-hidden="true" className="size-7 shrink-0 text-forest" strokeWidth={1.5} />
                  <div>
                    <h4 className="font-bold text-ink">{tip.title}</h4>
                    <p className="mt-1 text-[15px]">{tip.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Section>

        {/* Members will see real posts here once posts exist; until then this block is only an invitation. */}
        {!member && <OthersPreview slug={slug} viewer={viewer} />}

        <Section id="myths" n={5} title={t("sections.myths")}>
          <ul className="flex flex-col gap-3">
            {guide.myths.map((item) => (
              <li key={item.myth} className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-peach/45 p-4">
                  <span className="inline-block rounded-full bg-peach px-3 py-0.5 text-sm font-semibold text-peach-ink">{t("myth")}</span>
                  <p className="mt-2 text-ink">{item.myth}</p>
                </div>
                <div className="rounded-2xl bg-sage-tint p-4">
                  <span className="inline-block rounded-full bg-sage/20 px-3 py-0.5 text-sm font-semibold text-forest">{t("fact")}</span>
                  <p className="mt-2 text-ink">{item.fact}</p>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="doctor" n={6} title={t("sections.doctor")}>
          {/* Warm amber, not red: important without being alarming. */}
          <div className="flex gap-5 rounded-2xl bg-sun/35 p-5 sm:p-6">
            <Image src={avatarSrc("buttercup")} alt="" width={72} height={72} className="hidden size-18 shrink-0 rounded-full sm:block" />
            <div className="flex flex-col gap-4">
              <div>
                <h4 className="font-bold text-ink">{t("doctorSoon")}</h4>
                <ul className="mt-2 flex list-disc flex-col gap-1.5 ps-5">
                  {guide.doctor.soon.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-ink">{t("doctorUrgent")}</h4>
                <ul className="mt-2 flex list-disc flex-col gap-1.5 ps-5 font-semibold text-ink">
                  {guide.doctor.urgent.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Section>

        <Section id="sources" n={7} title={t("sections.sources")}>
          <ol className="flex list-decimal flex-col gap-1.5 ps-5 text-[15px]">
            {guide.sources.map((source) => (
              <li key={source.url}>
                <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-forest underline underline-offset-4 hover:text-ink">
                  {source.title}
                </a>
              </li>
            ))}
          </ol>
        </Section>

        {!member && <ClosingCard slug={slug} viewer={viewer} />}
      </article>

      <aside className="hidden lg:block">
        <div className="sticky top-20 rounded-[1.5rem] bg-surface p-4 shadow-card">
          <GuideToc title={t("onThisPage")} sections={sections} variant="aside" />
        </div>
      </aside>
    </div>
  );
}

function Section({ id, n, title, children }: { id: GuideSection; n: number; title: string; children: React.ReactNode }) {
  return (
    // scroll-mt: jumping here from the contents must not hide the heading under the sticky tabs.
    <section id={id} aria-labelledby={`${id}-title`} className="flex scroll-mt-44 flex-col gap-3 text-[17px] leading-relaxed lg:scroll-mt-24">
      <h3 id={`${id}-title`} className="text-2xl font-bold">
        {n}. {title}
      </h3>
      {children}
    </section>
  );
}

async function OthersPreview({ slug, viewer }: { slug: CircleSlug; viewer: Viewer }) {
  const t = await getTranslations("circles.guide");
  const kinds = [
    { label: t("othersStory"), art: "daisy" },
    { label: t("othersQuestion"), art: "lavender" },
    { label: t("othersTip"), art: "fern" },
  ] as const;

  return (
    <section aria-labelledby="others-title" className="flex flex-col gap-3">
      <h3 id="others-title" className="text-xl font-bold">
        {t("others")}
      </h3>
      <ul className="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-1 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0">
        {kinds.map((kind) => (
          <li key={kind.label} aria-hidden="true" className="flex w-44 shrink-0 snap-start flex-col gap-3 rounded-2xl bg-surface p-4 shadow-card sm:w-auto">
            <div className="flex items-start justify-between">
              <Image src={avatarSrc(kind.art)} alt="" width={40} height={40} className="size-10 rounded-full" />
              <Lock className="size-4 text-olive-ink" />
            </div>
            <p className="font-semibold text-ink">{kind.label}</p>
            {/* Blurred lines stand in for the text members can read. */}
            <div className="flex flex-col gap-2">
              <span className="h-2 w-full rounded-full bg-cream" />
              <span className="h-2 w-5/6 rounded-full bg-cream" />
              <span className="h-2 w-2/3 rounded-full bg-cream" />
            </div>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap items-center justify-between gap-2 text-[15px]">
        <p>{viewer === "visitor" ? t("othersLockedVisitor") : t("othersLockedMember")}</p>
        <Link href={routes.circle(slug, "posts")} scroll={false} className="inline-flex items-center gap-1 font-semibold text-forest underline underline-offset-4">
          {t("seeMore")}
          <DirectionalArrow />
        </Link>
      </div>
    </section>
  );
}

async function ClosingCard({ slug, viewer }: { slug: CircleSlug; viewer: Viewer }) {
  const [t, tc] = await Promise.all([getTranslations("circles.guide"), getTranslations("circles")]);

  return (
    <section className="flex flex-col items-start gap-5 rounded-[1.75rem] bg-sage-tint p-6 sm:flex-row sm:items-center sm:p-7">
      <Image src={avatarSrc("daisy")} alt="" width={80} height={80} className="hidden size-20 shrink-0 rounded-full sm:block" />
      <div className="flex-1">
        <h3 className="text-xl font-bold">{t("closingTitle")}</h3>
        <p className="mt-1">{viewer === "visitor" ? t("closingBodyVisitor") : t("closingBody")}</p>
      </div>
      {viewer === "visitor" ? (
        <ButtonLink href={`${routes.signUp}?next=${encodeURIComponent(routes.circle(slug, "guide"))}`} className="w-full sm:w-auto">
          {tc("public.join")}
        </ButtonLink>
      ) : (
        <div className="w-full sm:w-auto">
          <JoinCircleButton slug={slug} variant="solid" label={tc("joinCircle")} stayOn="guide" fullWidth />
        </div>
      )}
    </section>
  );
}
