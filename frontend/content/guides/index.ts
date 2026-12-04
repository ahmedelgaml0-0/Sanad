import type { Locale } from "@/i18n/config";
import { chronicFatigue } from "./en/chronic-fatigue";
import { chronicPain } from "./en/chronic-pain";
import { crohnsIbd } from "./en/crohns-ibd";
import { migraine } from "./en/migraine";
import type { Guide } from "./types";

// One guide per circle per language. Adding Arabic means an "ar" entry here with its own files;
// Record<Locale, …> makes forgetting one a type error.
const guides: Record<Locale, Record<string, Guide>> = {
  en: {
    migraine,
    "chronic-pain": chronicPain,
    "chronic-fatigue": chronicFatigue,
    "crohns-ibd": crohnsIbd,
  },
};

export function getGuide(locale: Locale, slug: string): Guide | null {
  return guides[locale][slug] ?? null;
}

const WORDS_PER_MINUTE = 200;

// Worked out from the text, so it can't go stale when a guide is edited.
export function readMinutes(guide: Guide): number {
  const text = [
    ...guide.whatItIs,
    ...guide.howItWorks.text,
    ...guide.experiences.map((e) => e.text),
    ...guide.dailyLife.flatMap((d) => [d.title, d.text]),
    ...guide.myths.flatMap((m) => [m.myth, m.fact]),
    ...guide.doctor.soon,
    ...guide.doctor.urgent,
  ].join(" ");
  return Math.max(1, Math.ceil(text.split(/\s+/).length / WORDS_PER_MINUTE));
}
