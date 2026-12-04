import type { Guide } from "../types";

export const chronicFatigue: Guide = {
  title: "Understanding ME/CFS",
  updatedOn: "2026-12-02",
  whatItIs: [
    "Myalgic encephalomyelitis, also called chronic fatigue syndrome (ME/CFS), is a long-term condition that can affect many parts of the body. Its main symptom is extreme tiredness that most people describe as overwhelming, and different from any tiredness they'd had before.",
    "The cause isn't known, and there's no single test for it. Doctors diagnose it from the symptoms, after ruling out other conditions that could cause them.",
  ],
  howItWorks: {
    text: [
      "A defining part of ME/CFS is post-exertional malaise (PEM): symptoms get worse after physical or mental activity, even things like socialising or studying.",
      "The crash often comes hours or days later, so it's easy to overdo things without noticing, and it can take weeks to recover. How severe ME/CFS is varies from person to person, and from day to day.",
    ],
    steps: [
      { label: "Activity", art: "sprout" },
      { label: "A delay", art: "lavender" },
      { label: "Symptoms worsen", art: "buttercup" },
      { label: "Slow recovery", art: "fern" },
    ],
    stepsNote: "The delay can be hours or days, which is why the crash rarely feels connected to its cause.",
  },
  experiences: [
    { icon: "battery", text: "Overwhelming tiredness that rest doesn't fix" },
    { icon: "moon", text: "Sleep that doesn't leave you refreshed" },
    { icon: "brain", text: "Brain fog: trouble thinking, remembering or concentrating" },
    { icon: "pulse", text: "Muscle or joint pain, and headaches" },
    { icon: "nausea", text: "Feeling dizzy or sick" },
  ],
  dailyLife: [
    {
      icon: "battery",
      title: "Manage your energy",
      text: "Plan your day around the energy you have, not the tasks waiting, and rest before you're exhausted.",
    },
    {
      icon: "notebook",
      title: "Keep a symptom diary",
      text: "Writing down activity and crashes side by side helps you find your limits, and gives your doctor a clearer picture.",
    },
    {
      icon: "moon",
      title: "Protect your sleep",
      text: "A steady routine for winding down and waking up can make the nights a little kinder.",
    },
    {
      icon: "people",
      title: "Plan care together",
      text: "Ask your doctor about a care plan made with you, covering energy, sleep and support at work or school.",
    },
  ],
  myths: [
    {
      myth: "It's just being tired.",
      fact: "ME/CFS fatigue is overwhelming and different from ordinary tiredness, and it comes with other symptoms too.",
    },
    {
      myth: "Pushing through will build your strength back up.",
      fact: "Symptoms can get worse after activity, so pushing past your limits can make you more unwell for days or weeks.",
    },
  ],
  doctor: {
    soon: ["You feel extremely tired all the time and don't know why.", "Your symptoms are changing or getting worse."],
    urgent: ["Get medical help straight away if you have new or severe symptoms that worry you."],
  },
  sources: [
    { title: "NHS: ME/CFS overview", url: "https://www.nhs.uk/conditions/chronic-fatigue-syndrome-cfs/" },
    { title: "NHS: Symptoms of ME/CFS", url: "https://www.nhs.uk/conditions/chronic-fatigue-syndrome-cfs/symptoms/" },
  ],
};
