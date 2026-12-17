import { House, UserRound, Users } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { routes } from "@/lib/routes";
import { TabLink } from "./TabLink";

const icon = "size-6";

// Phones only: the main destinations sit where thumbs reach. Notifications live in the header; "Ask" joins the centre with posts.
export async function MobileTabBar() {
  const t = await getTranslations("app.nav");

  return (
    <nav
      aria-label={t("label")}
      className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 items-center border-t border-border bg-surface px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] md:hidden"
    >
      <TabLink href={routes.app} label={t("home")} icon={<House aria-hidden="true" className={icon} strokeWidth={1.75} />} />
      <TabLink href={routes.circles} label={t("circles")} icon={<Users aria-hidden="true" className={icon} strokeWidth={1.75} />} />
      <TabLink href={routes.profile} label={t("profileShort")} icon={<UserRound aria-hidden="true" className={icon} strokeWidth={1.75} />} />
    </nav>
  );
}
