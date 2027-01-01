import type { Locale } from "@/i18n/config";
import type { CircleSlug } from "@/lib/circles";
import { adhd } from "./en/adhd";
import { chronicFatigue } from "./en/chronic-fatigue";
import { chronicPain } from "./en/chronic-pain";
import { crohnsIbd } from "./en/crohns-ibd";
import { endometriosis } from "./en/endometriosis";
import { migraine } from "./en/migraine";
import { obesity } from "./en/obesity";
import { pilesFissures } from "./en/piles-fissures";
import type { Guide } from "./types";

// One guide per circle per language. Adding Arabic means an "ar" entry here with its own files;
// the Records make forgetting a language or a circle a type error.
const guides: Record<Locale, Record<CircleSlug, Guide>> = {
  en: {
    migraine,
    adhd,
    "chronic-fatigue": chronicFatigue,
    "piles-fissures": pilesFissures,
    obesity,
    "chronic-pain": chronicPain,
    "crohns-ibd": crohnsIbd,
    endometriosis,
  },
};

export const getGuide = (locale: Locale, slug: CircleSlug): Guide => guides[locale][slug];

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
