import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Logo } from "@/components/ui/Logo";
import { routes } from "@/lib/routes";

// Outside any shell (the page never got far enough to know who's looking), so it brings its own logo.
export default async function CircleNotFound() {
  const t = await getTranslations("circles.notFound");

  return (
    <main className="mx-auto flex min-h-screen max-w-lg flex-col items-center justify-center gap-4 px-6 text-center">
      <Logo className="h-8 w-auto" />
      <h1 className="mt-4 text-3xl font-bold">{t("title")}</h1>
      <p className="text-[17px]">{t("body")}</p>
      <ButtonLink href={routes.circles}>{t("cta")}</ButtonLink>
    </main>
  );
}
