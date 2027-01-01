import { getFormatter, getTranslations } from "next-intl/server";
import type { LegalPage } from "@/content/legal/types";
import { CONTACT_URL } from "@/lib/site";

export async function LegalArticle({ page }: { page: LegalPage }) {
  const [t, format] = await Promise.all([getTranslations("legal"), getFormatter()]);
  const updated = format.dateTime(new Date(page.updatedOn), { day: "numeric", month: "long", year: "numeric" });

  return (
    <article className="mx-auto flex max-w-[42rem] flex-col gap-9 pt-8 pb-20 text-[17px] leading-relaxed md:pt-14">
      <header className="flex flex-col gap-3">
        <h1 className="font-serif text-4xl font-medium sm:text-5xl">{page.title}</h1>
        <p className="text-sm text-muted">{t("updated", { date: updated })}</p>
        <p className="text-lg">{page.intro}</p>
      </header>

      {page.sections.map((section) => (
        <section key={section.title} className="flex flex-col gap-2.5">
          <h2 className="text-xl font-bold">{section.title}</h2>
          {section.text && <p>{section.text}</p>}
          {section.points && (
            <ul className="flex list-disc flex-col gap-2 ps-5 marker:text-olive-ink">
              {section.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          )}
        </section>
      ))}

      <section className="flex flex-col gap-2.5">
        <h2 className="text-xl font-bold">{t("contactTitle")}</h2>
        <p>
          {t.rich("contact", {
            link: (chunks) => (
              <a href={CONTACT_URL} className="font-semibold text-ink underline underline-offset-4 hover:text-forest">
                {chunks}
              </a>
            ),
          })}
        </p>
      </section>
    </article>
  );
}
