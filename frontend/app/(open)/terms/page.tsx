import type { Metadata } from "next";
import { getLegalPage } from "@/content/legal";
import { defaultLocale } from "@/i18n/config";
import { LegalArticle } from "../_components/LegalArticle";
import { PublicShell } from "../_components/PublicShell";

const page = getLegalPage(defaultLocale, "terms");

export const metadata: Metadata = { title: page.title };

export default function TermsPage() {
  return (
    <PublicShell>
      <LegalArticle page={page} />
    </PublicShell>
  );
}
