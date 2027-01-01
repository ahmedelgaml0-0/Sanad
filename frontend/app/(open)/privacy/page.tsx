import type { Metadata } from "next";
import { getLegalPage } from "@/content/legal";
import { defaultLocale } from "@/i18n/config";
import { LegalArticle } from "../_components/LegalArticle";
import { PublicShell } from "../_components/PublicShell";

const page = getLegalPage(defaultLocale, "privacy");

export const metadata: Metadata = { title: page.title };

export default function PrivacyPage() {
  return (
    <PublicShell>
      <LegalArticle page={page} />
    </PublicShell>
  );
}
