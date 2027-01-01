import type { Locale } from "@/i18n/config";
import { privacyEn, termsEn } from "./en";
import type { LegalPage } from "./types";

const pages: Record<Locale, Record<"privacy" | "terms", LegalPage>> = { en: { privacy: privacyEn, terms: termsEn } };

export const getLegalPage = (locale: Locale, name: "privacy" | "terms"): LegalPage => pages[locale][name];
