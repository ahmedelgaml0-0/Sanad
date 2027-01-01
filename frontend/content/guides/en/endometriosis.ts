import type { Guide } from "../types";

export const endometriosis: Guide = {
  title: "Understanding endometriosis",
  updatedOn: "2026-12-26",
  whatItIs: [
    "Endometriosis is a long-term condition where cells like the ones lining the womb grow in other places. Often that’s around the ovaries, the fallopian tubes and the lining of the pelvis, and sometimes the bladder or bowel.",
    "It affects around 1 in 10 women of reproductive age, about 190 million people worldwide. The cause isn’t known, though it’s more likely if a close relative has it.",
  ],
  howItWorks: {
    text: [
      "Cells growing where they don’t belong irritate the area around them. That causes inflammation, and over time it can leave scar tissue. This is where the pain comes from, and why it can appear away from the womb and outside a period.",
      "It’s very different from one person to the next. Some people have pain every day and others have no symptoms at all.",
      "Because the symptoms look like those of other conditions, a diagnosis takes between 4 and 12 years on average.",
    ],
    steps: [
      { label: "Cells grow elsewhere", art: "sprout" },
      { label: "Inflammation", art: "buttercup" },
      { label: "Scar tissue", art: "olive" },
      { label: "Pain", art: "blossom" },
    ],
  },
  experiences: [
    { icon: "pulse", text: "Period pain strong enough to stop your day" },
    { icon: "timer", text: "Heavy periods, changing a pad or tampon every hour or two" },
    { icon: "sparkles", text: "Pain low in the tummy at other times, or when you poo or pee" },
    { icon: "people", text: "Pain during or after sex" },
    { icon: "battery", text: "Extreme tiredness" },
    { icon: "heart", text: "Low mood, or worry about getting pregnant" },
  ],
  dailyLife: [
    {
      icon: "notebook",
      title: "Write it down",
      text: "Note when it hurts, how much, and what it stopped you doing. It makes the first appointment much easier.",
    },
    {
      icon: "pill",
      title: "Treatment can start early",
      text: "Painkillers and hormonal treatment can begin before surgery confirms anything. Ask what fits you.",
    },
    {
      icon: "people",
      title: "Tell someone close",
      text: "This pain is easy to hide and easy to play down. One person who knows can make the bad days lighter.",
    },
    {
      icon: "heart",
      title: "Go back if it isn’t working",
      text: "Treatment is often adjusted more than once. If yours isn’t helping, that’s a reason to return, not to give up.",
    },
  ],
  myths: [
    {
      myth: "Painful periods are normal, everyone has them.",
      fact: "Some discomfort is common. Pain that keeps you from work, study or your normal day deserves a doctor’s attention.",
      alsoAPost: true,
    },
    {
      myth: "Having it means you can’t have children.",
      fact: "It can make getting pregnant harder, but many people with endometriosis do get pregnant.",
    },
    {
      myth: "Surgery cures it.",
      fact: "There’s no cure yet. Surgery can help a lot, but symptoms sometimes return. Medicines and support can help manage them.",
    },
  ],
  doctor: {
    soon: [
      "Your periods are painful or heavy enough to change your plans.",
      "You have pain in your lower tummy at other times, or when you poo, pee or have sex.",
      "You’re already being treated and it isn’t helping.",
    ],
    urgent: ["Get medical help straight away for sudden, severe pain low in your tummy, even if you’re used to pain there."],
  },
  sources: [
    { title: "NHS: Endometriosis", url: "https://www.nhs.uk/conditions/endometriosis/" },
    { title: "WHO: Endometriosis", url: "https://www.who.int/news-room/fact-sheets/detail/endometriosis" },
    {
      title: "Mayo Clinic: When to see a doctor for pelvic pain",
      url: "https://www.mayoclinic.org/symptoms/pelvic-pain/basics/when-to-see-doctor/sym-20050898",
    },
  ],
};
