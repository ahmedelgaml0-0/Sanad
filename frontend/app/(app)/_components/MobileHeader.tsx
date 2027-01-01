import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { Avatar } from "@/components/ui/Avatar";
import { Logo } from "@/components/ui/Logo";
import { routes } from "@/lib/routes";
import type { AuthUser } from "@/types/auth";

// Phones only: there's no rail, so the logo and profile live in a slim header.
export async function MobileHeader({ user }: { user: AuthUser }) {
  const t = await getTranslations("app.nav");

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between bg-background/90 px-4 py-2 backdrop-blur md:hidden">
      <Logo href={routes.app} className="h-7 w-auto" />
      <Link href={routes.profile} className="grid size-11 place-items-center rounded-full">
        <Avatar avatar={user.avatar} size={34} />
        <span className="sr-only">{t("profile")}</span>
      </Link>
    </header>
  );
}
