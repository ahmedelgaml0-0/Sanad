import type { Guide } from "../types";

export const crohnsIbd: Guide = {
  title: "Understanding Crohn's and colitis",
  updatedOn: "2026-12-02",
  whatItIs: [
    "Inflammatory bowel disease (IBD) is the name for long-term conditions where the gut becomes inflamed. The two main ones are Crohn's disease and ulcerative colitis.",
    "They can't currently be cured, but treatment can keep symptoms away for long periods, called remission. How IBD affects you depends on your symptoms and how well treatment works for you.",
  ],
  howItWorks: {
    text: [
      "Symptoms usually come and go. When they come back it's called a flare-up, and the calmer times in between are remission. A flare-up can last from a few days to several months.",
      "The exact cause isn't known. You're more likely to have IBD if a close relative has it, and smoking raises the risk of flare-ups in Crohn's.",
    ],
    steps: [
      { label: "Remission", art: "fern" },
      { label: "Flare-up", art: "buttercup" },
      { label: "Settling again", art: "sprout" },
    ],
    stepsNote: "Everyone's pattern is different, and symptoms during a flare-up can change over time.",
  },
  experiences: [
    { icon: "timer", text: "Diarrhoea that keeps coming back" },
    { icon: "pulse", text: "Tummy pain" },
    { icon: "sparkles", text: "Blood or mucus in your poo" },
    { icon: "battery", text: "Feeling tired all the time" },
    { icon: "weight", text: "Losing weight without trying" },
  ],
  dailyLife: [
    {
      icon: "notebook",
      title: "Track your flare-ups",
      text: "Noting symptoms, food and stressful weeks helps you notice patterns early and share them with your care team.",
    },
    {
      icon: "pill",
      title: "Keep your treatment going",
      text: "Taking medicines as prescribed, even when you feel well, lowers the chance of a flare-up.",
    },
    {
      icon: "map",
      title: "Plan your outings",
      text: "Knowing where toilets are before you go out can take a lot of the worry away.",
    },
    {
      icon: "smokeFree",
      title: "Stay smoke-free",
      text: "Smoking can make flare-ups more likely. Ask your doctor for support if you'd like to stop.",
    },
  ],
  myths: [
    {
      myth: "It's caused by something you ate.",
      fact: "The exact cause isn't known, and diet doesn't cause IBD, though some foods can make symptoms worse for some people.",
    },
    {
      myth: "IBD is the same as IBS.",
      fact: "IBD involves inflammation of the gut. IBS is a different condition that doesn't.",
    },
    {
      myth: "Feeling fine means it's gone.",
      fact: "IBD is lifelong. Remission can last a long time, and staying in touch with your care team helps keep it that way.",
    },
  ],
  doctor: {
    soon: ["Your symptoms are getting worse, or treatment isn't helping.", "You have diarrhoea that lasts more than 7 days."],
    urgent: ["Get help the same day if you have bloody diarrhoea, or your poo is black or dark red."],
  },
  sources: [
    { title: "NHS: Crohn's disease", url: "https://www.nhs.uk/conditions/crohns-disease/" },
    { title: "NHS: Inflammatory bowel disease", url: "https://www.nhs.uk/conditions/inflammatory-bowel-disease/" },
    { title: "Mayo Clinic: Inflammatory bowel disease", url: "https://www.mayoclinic.org/diseases-conditions/inflammatory-bowel-disease/symptoms-causes/syc-20353315" },
    { title: "Crohn's & Colitis UK: Flare-ups", url: "https://crohnsandcolitis.org.uk/about-crohns-and-colitis/publications/what-to-do-if-you-are-having-a-flare-up" },
  ],
};
