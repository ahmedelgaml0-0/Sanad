import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { buttonStyles } from "@/components/ui/buttonStyles";
import { routes } from "@/lib/routes";
import { PageContainer } from "../../_components/PageContainer";

export default async function ProfileNotFound() {
  const t = await getTranslations("app.profile.notFound");

  return (
    <PageContainer className="flex max-w-5xl! flex-col items-start gap-4 pt-12 pb-28">
      <h1 className="font-serif text-4xl">{t("title")}</h1>
      <p className="text-lg">{t("text")}</p>
      <Link href={routes.app} className={buttonStyles("primary", "lg")}>
        {t("back")}
      </Link>
    </PageContainer>
  );
}
