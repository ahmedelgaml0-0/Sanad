import type { Guide } from "../types";

export const chronicPain: Guide = {
  title: "Understanding chronic pain",
  updatedOn: "2026-12-02",
  whatItIs: [
    "Chronic pain, also called long-term or persistent pain, is pain that has lasted for three months or more, or longer than you’d expect something to heal.",
    "Sometimes it’s caused by another condition, such as arthritis or endometriosis. Often the cause isn’t clear. Both are real, and both can happen at the same time.",
  ],
  howItWorks: {
    text: [
      "Short-term pain is a warning signal that something needs care. With long-term pain, the nervous system, including the brain, can stay on alert and keep sending pain signals even when there’s no new damage.",
      "That’s why sleep, stress, mood and activity can all change how much it hurts, and why good care looks at the whole of your life, not only the painful spot.",
    ],
  },
  experiences: [
    { icon: "pulse", text: "Aching, burning or stabbing pain that doesn’t go away" },
    { icon: "moon", text: "Trouble sleeping" },
    { icon: "battery", text: "Feeling tired and worn down" },
    { icon: "heart", text: "Low mood or worry about the future" },
    { icon: "footprints", text: "Everyday tasks taking more out of you" },
  ],
  dailyLife: [
    {
      icon: "timer",
      title: "Pace yourself",
      text: "Spread tasks through the day and week, and build up slowly, so a good day doesn’t turn into a bad few days.",
    },
    {
      icon: "footprints",
      title: "Keep gently moving",
      text: "Gentle activity you enjoy is one of the most important parts of managing long-term pain. Resting a lot tends to make it worse over time.",
    },
    {
      icon: "moon",
      title: "Look after sleep and stress",
      text: "Poor sleep and stress can make pain feel stronger, so small steps here can help too.",
    },
    {
      icon: "people",
      title: "Plan care together",
      text: "Painkillers usually aren’t the main way to manage long-term pain. Ask your doctor what could help, including a referral to a pain clinic.",
    },
  ],
  myths: [
    {
      myth: "Pain that lasts this long must mean more damage.",
      fact: "Persistent pain doesn’t always mean ongoing damage. The nervous system can stay sensitive after the original cause.",
      alsoAPost: true,
    },
    {
      myth: "If no one can find a cause, it’s in your head.",
      fact: "Chronic pain is a real long-term condition, like diabetes or asthma, even when the cause isn’t clear.",
    },
    {
      myth: "Rest is the best medicine.",
      fact: "Resting and avoiding activity usually makes long-term pain worse. Gentle, paced activity helps more.",
    },
  ],
  doctor: {
    soon: [
      "Your pain is new, or getting worse.",
      "Your medicines aren’t helping after a reasonable time.",
      "You’d like help making a longer-term plan.",
    ],
    urgent: ["Get medical help straight away if pain comes on suddenly and severely, or with new symptoms that worry you."],
  },
  sources: [
    { title: "NICE: Chronic pain, information for the public", url: "https://www.nice.org.uk/guidance/ng193/informationforpublic" },
    { title: "Gloucestershire Hospitals NHS: Understanding persistent pain", url: "https://gloshospitals.nhs.uk/your-visit/patient-information-leaflets/understanding-persistent-pain-ghpi1601" },
    { title: "UHCW NHS: Persistent pain", url: "https://www.uhcw.nhs.uk/self-care/persistent-pain/" },
  ],
};
