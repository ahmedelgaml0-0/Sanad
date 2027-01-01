import type { CircleSlug } from "@/lib/circles";
import { adhd } from "./adhd";
import { chronicFatigue } from "./chronic-fatigue";
import { chronicPain } from "./chronic-pain";
import { crohnsIbd } from "./crohns-ibd";
import { endometriosis } from "./endometriosis";
import { migraine } from "./migraine";
import { obesity } from "./obesity";
import { pilesFissures } from "./piles-fissures";
import type { Story } from "./story";

// A new circle can go without one for a while: its plant just stands there.
export const circleStories: Partial<Record<CircleSlug, Story>> = {
  migraine,
  adhd,
  "chronic-fatigue": chronicFatigue,
  "piles-fissures": pilesFissures,
  obesity,
  "chronic-pain": chronicPain,
  "crohns-ibd": crohnsIbd,
  endometriosis,
};
