import type { Guide } from "../types";

export const migraine: Guide = {
  title: "Understanding migraine",
  updatedOn: "2026-12-02",
  whatItIs: [
    "Migraine is a common long-term condition that causes attacks. The main symptom is usually a strong, throbbing headache, often on one side of the head, that can get worse when you move. It often comes with feeling sick and being very sensitive to light and sound.",
    "Between attacks, the symptoms usually go away completely. Some people have attacks a few times a year, others several times a week, and attacks can look different from one person to the next, or even from one attack to the next.",
  ],
  howItWorks: {
    text: [
      "It isn’t fully known what causes migraine. It’s linked to changes in how nerves and blood vessels in the brain behave, and you’re more likely to have it if a close family member does.",
      "An attack often moves through stages. Not everyone has every stage, and sometimes they happen at the same time.",
    ],
    steps: [
      { label: "Early signs", art: "sprout" },
      { label: "Aura (for some)", art: "lavender" },
      { label: "Headache", art: "buttercup" },
      { label: "Recovery", art: "fern" },
    ],
    stepsNote: "Stages can overlap or be absent. About 1 in 3 people with migraine have aura.",
  },
  experiences: [
    { icon: "pulse", text: "A throbbing headache, often on one side" },
    { icon: "sun", text: "Being very sensitive to light and sound" },
    { icon: "nausea", text: "Feeling or being sick" },
    { icon: "sparkles", text: "Aura: flashing lights, zigzag lines, or tingling and numbness" },
    { icon: "bed", text: "Feeling very tired before or after an attack" },
  ],
  dailyLife: [
    {
      icon: "notebook",
      title: "Keep a simple diary",
      text: "Note when attacks happen, what you’d eaten and how you’d slept. Patterns help you and your doctor spot what might trigger them.",
    },
    {
      icon: "moon",
      title: "Make room for rest",
      text: "Many people find that lying down in a quiet, dark room helps during an attack.",
    },
    {
      icon: "bowl",
      title: "Find a steady rhythm",
      text: "Skipping meals, stress and tiredness are common triggers, so regular meals, plenty of water and enough sleep can help.",
    },
    {
      icon: "people",
      title: "Plan care together",
      text: "Taking painkillers on many days can itself cause more headaches. Ask your doctor about a plan that fits you, including ways to prevent attacks.",
    },
  ],
  myths: [
    {
      myth: "Migraine is just a bad headache.",
      fact: "An attack can also bring sickness, sensitivity to light and sound, and aura, and can stop you doing everyday things.",
      alsoAPost: true,
    },
    {
      myth: "If painkillers don’t help, nothing will.",
      fact: "There are other treatments, including ones that help prevent attacks. A doctor can talk you through the options.",
    },
  ],
  doctor: {
    soon: [
      "You have attacks more than once a week.",
      "You’re finding your migraine hard to control.",
      "Attacks are severe, getting worse, or regularly come before or during your period.",
    ],
    urgent: [
      "Get help the same day if an attack has lasted longer than 72 hours, aura lasts longer than an hour, or you’re pregnant or have just had a baby.",
      "Call your local emergency number if a headache comes on suddenly and is extremely painful.",
      "Call your local emergency number if you have trouble speaking or remembering things, loss of vision or double vision, confusion, a seizure, or weakness on one side of your body or face.",
    ],
  },
  sources: [
    { title: "NHS: Migraine", url: "https://www.nhs.uk/conditions/migraine/" },
    { title: "HSE: Symptoms of migraine", url: "https://www.hse.ie/conditions/migraine/symptoms/" },
  ],
};
