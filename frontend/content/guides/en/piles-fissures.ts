import type { Guide } from "../types";

export const pilesFissures: Guide = {
  title: "Understanding piles and fissures",
  updatedOn: "2026-12-26",
  whatItIs: [
    "Piles (also called haemorrhoids) are swollen blood vessels that form lumps inside or around the bottom. Many people have them without any symptoms, and they often settle within a few days.",
    "A fissure is something else: a small tear in the lining of the anal canal, the last part of the bowel. The two are easy to mix up because both can hurt and both can bleed.",
  ],
  howItWorks: {
    text: [
      "Both often start with constipation and pushing too hard. Pregnancy, childbirth and long-lasting diarrhoea make them more likely too, and so, for piles, do heavy lifting and getting older.",
      "How it hurts is a clue. A fissure usually gives a sharp pain while you poo, then a burning that can last for hours. Piles are more often itchy or lumpy. Both can leave bright red blood.",
      "A fissure can also keep itself going: the pain makes the muscle around it tighten, and a tight muscle slows the healing. Most still heal within a few days or weeks.",
    ],
    steps: [
      { label: "Hard poo", art: "olive" },
      { label: "Small tear", art: "blossom" },
      { label: "Muscle tightens", art: "lavender" },
      { label: "Slower healing", art: "fern" },
    ],
    stepsNote: "How a fissure can keep going. Softer poo helps to break the circle.",
  },
  experiences: [
    { icon: "pulse", text: "Sharp or burning pain when you poo" },
    { icon: "sparkles", text: "Itching, soreness or a lump around the bottom" },
    { icon: "notebook", text: "Bright red blood on the paper or in the toilet" },
    { icon: "timer", text: "Feeling you still need to go after you’ve been" },
    { icon: "people", text: "Being too embarrassed to tell anyone" },
  ],
  dailyLife: [
    {
      icon: "bowl",
      title: "Keep things soft",
      text: "Plenty of fluids and fibre make poo softer, so there’s less pushing and less pain.",
    },
    {
      icon: "timer",
      title: "Go when you need to, then leave",
      text: "Don’t hold it in, don’t push hard, and don’t stay sitting there with your phone.",
    },
    {
      icon: "footprints",
      title: "Lift your feet",
      text: "A small stool under your feet puts your body in an easier position to go.",
    },
    {
      icon: "heart",
      title: "Soothe it",
      text: "A warm bath can ease the pain. Keep the area clean and pat it dry instead of rubbing.",
    },
    {
      icon: "pill",
      title: "Ask a pharmacist",
      text: "They can suggest a cream or something to soften your poo. Avoid codeine, which causes constipation, and don’t take ibuprofen if piles are bleeding.",
    },
  ],
  myths: [
    {
      myth: "It’s rare, and a bit shameful.",
      fact: "Both are common, and doctors and pharmacists see them all the time. There’s nothing to be embarrassed about.",
      alsoAPost: true,
    },
    {
      myth: "If it hurts, it must be piles.",
      fact: "Piles are more common, but strong pain more often comes from a fissure. The two need different care, so it’s worth finding out.",
    },
    {
      myth: "A little blood is normal, just ignore it.",
      fact: "Bleeding from the bottom should always be checked. It’s often something simple, but only a check can tell you that.",
    },
  ],
  doctor: {
    soon: [
      "You’re bleeding from your bottom, even a little.",
      "It isn’t better after a week of looking after it at home, or it keeps coming back.",
      "The pain is severe, or your poo has changed in a way that isn’t usual for you.",
    ],
    urgent: [
      "Get help the same day if you also feel hot, shivery or very unwell, or there’s pus.",
      "Get emergency help if the bleeding doesn’t stop, there’s a lot of blood or large clots, or the pain is unbearable.",
    ],
  },
  sources: [
    { title: "NHS: Piles (haemorrhoids)", url: "https://www.nhs.uk/conditions/piles-haemorrhoids/" },
    { title: "NHS: Anal fissure", url: "https://www.nhs.uk/conditions/anal-fissure/" },
    { title: "NHS: Anal pain", url: "https://www.nhs.uk/symptoms/anal-pain/" },
    { title: "nidirect: Anal fissure", url: "https://www.nidirect.gov.uk/conditions/anal-fissure" },
    { title: "Cleveland Clinic: Anal fissures", url: "https://my.clevelandclinic.org/health/diseases_conditions/hic_Anal_Fissures" },
  ],
};
