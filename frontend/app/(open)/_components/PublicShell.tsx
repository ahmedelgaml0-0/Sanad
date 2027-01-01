import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Logo } from "@/components/ui/Logo";
import { Toaster } from "@/components/ui/Toaster";
import { routes } from "@/lib/routes";

// The frame for visitors who aren't signed in: no app navigation, just a way in.
// returnTo brings them back to the page they were reading after signing in or up; pages like Privacy leave it out.
export async function PublicShell({ returnTo, children }: { returnTo?: string; children: ReactNode }) {
  const t = await getTranslations("circles.public");
  const next = returnTo ? `?next=${encodeURIComponent(returnTo)}` : "";

  return (
    <div className="relative isolate flex min-h-screen flex-col">
      <header className="sticky top-0 z-30 bg-background/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-10">
          <Logo className="h-7 w-auto sm:h-8" />
          <nav className="flex items-center gap-2">
            {/* Wrapped: the button's own inline-flex would override "hidden". Phones keep only the main action. */}
            <span className="hidden sm:block">
              <ButtonLink href={`${routes.signIn}${next}`} variant="secondary">
                {t("signIn")}
              </ButtonLink>
            </span>
            <ButtonLink href={`${routes.signUp}${next}`}>{t("join")}</ButtonLink>
          </nav>
        </div>
      </header>
      <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6 lg:px-10">
        {children}
      </main>
      <Toaster />
    </div>
  );
}
