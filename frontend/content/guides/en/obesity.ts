import type { Guide } from "../types";

export const obesity: Guide = {
  title: "Understanding obesity",
  updatedOn: "2026-12-26",
  whatItIs: [
    "Obesity is a long-term condition in which body weight starts to affect health. It usually develops slowly, and it rarely has one cause.",
    "Food and activity matter, but so do genes, sleep, stress, medicines, other conditions and the place you live. Some of these aren’t in your control, and it can develop in people who eat well and stay active.",
  ],
  howItWorks: {
    text: [
      "Genes can influence how hungry you feel, how quickly you feel full, how active you are, and where your body stores fat. Usually it’s many genes, each adding a little; conditions caused by a single gene exist, but they’re rare.",
      "Studies of twins and families suggest that genes explain between 40% and 70% of the differences in body size between people. That describes a whole population. It doesn’t mean 70% of any one person’s weight is fixed.",
      "The body also defends its weight. When someone eats less, hormones raise their appetite and the body uses less energy, and both of these push the weight back up.",
    ],
    steps: [
      { label: "Eating less", art: "sprout" },
      { label: "Hunger rises", art: "buttercup" },
      { label: "Body saves energy", art: "olive" },
      { label: "Weight returns", art: "fern" },
    ],
    stepsNote: "This is biology doing its job, not a person failing at theirs.",
  },
  experiences: [
    { icon: "people", text: "Being judged by strangers, family and sometimes at the doctor’s" },
    { icon: "bowl", text: "Feeling hungry more often, or full later, than other people" },
    { icon: "weight", text: "Weight that comes back after hard work" },
    { icon: "heart", text: "Putting off care because of how you expect to be treated" },
  ],
  dailyLife: [
    {
      icon: "moon",
      title: "Take sleep seriously",
      text: "Poor sleep is linked with weight gain. Most adults need seven to nine hours.",
    },
    {
      icon: "pulse",
      title: "Look at stress too",
      text: "Long-term stress raises a hormone called cortisol, which increases appetite. Easing it is part of the care, not an extra.",
    },
    {
      icon: "pill",
      title: "Ask about your medicines",
      text: "Some medicines for depression, epilepsy, diabetes or blood pressure, and steroids, can add weight. Don’t stop one yourself; ask if there’s another option.",
    },
    {
      icon: "footprints",
      title: "Move for more than weight",
      text: "Choose movement you enjoy. It’s good for your health and your mood, whatever the scale says.",
    },
  ],
  myths: [
    {
      myth: "It’s only a lack of willpower.",
      fact: "Genes, hormones, sleep, stress, medicines and other conditions all play a part, and some of them can’t be chosen.",
    },
    {
      myth: "If the weight came back, they gave up.",
      fact: "After weight loss the body raises appetite and uses less energy. Regaining is a common, physical response.",
      alsoAPost: true,
    },
    {
      myth: "Treatment just means eating less.",
      fact: "Care can include sleep, mental health, food, movement, treating other conditions, medicines and surgery. It isn’t only about losing weight.",
    },
  ],
  doctor: {
    soon: [
      "Your weight is getting in the way of your daily life or your health.",
      "You gained weight after starting a medicine.",
      "You think another condition may be behind it, such as an underactive thyroid or polycystic ovary syndrome (PCOS).",
    ],
    urgent: ["Get medical help straight away if you have new or severe symptoms that worry you."],
  },
  sources: [
    { title: "HSE: Obesity", url: "https://www.hse.ie/conditions/obesity/" },
    { title: "NHS: Obesity", url: "https://www.nhs.uk/conditions/obesity/" },
    {
      title: "NIDDK: Factors affecting weight and health",
      url: "https://www.niddk.nih.gov/health-information/weight-management/adult-overweight-obesity/factors-affecting-weight-health",
    },
    { title: "CDC: Causes of obesity", url: "https://cdc.gov/obesity/basics/causes.html" },
    { title: "Review: The genetics of human obesity", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3673040" },
    { title: "Review: How the body responds to weight loss", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5556591" },
  ],
};
