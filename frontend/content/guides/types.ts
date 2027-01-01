import type { AvatarKey } from "@/lib/avatars";

// Every guide follows the same template (the one in the mockups), so it's typed data rather than free-form
// markdown: a missing section is a type error, and the page decides how each part looks.
// Section headings are shared and live in messages; only the content is here, one file per circle and language.

export type GuideIcon =
  | "pulse"
  | "sun"
  | "nausea"
  | "bed"
  | "sparkles"
  | "battery"
  | "brain"
  | "moon"
  | "notebook"
  | "bowl"
  | "people"
  | "footprints"
  | "timer"
  | "pill"
  | "map"
  | "smokeFree"
  | "heart"
  | "weight";

export type Guide = {
  title: string;
  // When the text was last checked against its sources (YYYY-MM-DD).
  updatedOn: string;
  whatItIs: string[];
  howItWorks: {
    text: string[];
    // An optional simple diagram, drawn from the avatar art so it matches the rest of Sanad.
    steps?: { label: string; art: AvatarKey }[];
    stepsNote?: string;
  };
  experiences: { icon: GuideIcon; text: string }[];
  dailyLife: { icon: GuideIcon; title: string; text: string }[];
  // alsoAPost: one of the circle's posts already says this, so home leaves the myth out.
  myths: { myth: string; fact: string; alsoAPost?: true }[];
  doctor: {
    // When to book a normal appointment.
    soon: string[];
    // When not to wait.
    urgent: string[];
  };
  sources: { title: string; url: string }[];
};
