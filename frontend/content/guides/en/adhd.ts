import type { Guide } from "../types";

export const adhd: Guide = {
  title: "Understanding ADHD",
  updatedOn: "2026-12-26",
  whatItIs: [
    "ADHD (attention deficit hyperactivity disorder) is a difference in how the brain grows and develops. It affects attention, impulses and energy, and it has nothing to do with how clever or how hard-working someone is.",
    "It starts in childhood and often carries on into adult life, yet many people only find out as adults. The exact cause often isn’t known, but genes play a part: it tends to run in families.",
  ],
  howItWorks: {
    text: [
      "ADHD shows up in two ways. One is inattention: getting distracted, forgetting, losing track of time or leaving things half done. The other is hyperactivity and impulsivity: feeling restless, talking a lot, deciding fast. Most people have some of both, and some have only one.",
      "In adults the restlessness is often on the inside, where nobody sees it. Long tasks are the hardest to finish, unless they’re interesting, which is why someone can lose an afternoon to one thing and not manage to start another.",
      "Symptoms can also grow when life asks for more: a new job, exams, a baby. That’s one reason it can stay hidden for years.",
    ],
  },
  experiences: [
    { icon: "brain", text: "Attention that slips away, even in the middle of a conversation" },
    { icon: "timer", text: "Struggling to plan time, start tasks or finish them" },
    { icon: "map", text: "Losing things, and forgetting what you just walked in for" },
    { icon: "sparkles", text: "Feeling restless inside while sitting still" },
    { icon: "pulse", text: "Interrupting or deciding quickly, then regretting it" },
  ],
  dailyLife: [
    {
      icon: "notebook",
      title: "Get it in writing",
      text: "Ask for instructions in writing as well as out loud, so nothing depends on remembering it.",
    },
    {
      icon: "map",
      title: "Break it down with someone",
      text: "Planning a big task together, one step at a time, makes it easier to start and to finish.",
    },
    {
      icon: "footprints",
      title: "Move, sleep, eat",
      text: "Activity you enjoy, regular sleep and regular meals all help with symptoms.",
    },
    {
      icon: "people",
      title: "Tell the people around you",
      text: "When friends, family or a manager know, a quieter desk or a gentle reminder becomes an easy thing to ask for.",
    },
  ],
  myths: [
    {
      myth: "It’s just laziness.",
      fact: "ADHD is about how the brain develops. Starting and finishing tasks can be hard even when someone badly wants to do them.",
    },
    {
      myth: "Only children have it.",
      fact: "It starts in childhood, but it often continues, and many people are first diagnosed as adults.",
      alsoAPost: true,
    },
    {
      myth: "If you can sit still, you don’t have it.",
      fact: "Some people have mostly the inattentive kind, which is harder to notice. It’s one reason ADHD is recognised less often in women.",
    },
  ],
  doctor: {
    soon: [
      "You think you may have ADHD and it’s affecting your studies, work or relationships.",
      "You also feel anxious or low. These often come along with ADHD and can be treated too.",
      "You’d like to talk about treatment: changes at work or home, talking therapy, or medicine started by a specialist. Not everyone needs or wants medicine.",
    ],
    urgent: ["If you have thoughts of ending your life, tell someone you trust and get medical help now. You don’t have to wait for an appointment."],
  },
  sources: [
    { title: "NHS: ADHD in adults", url: "https://www.nhs.uk/conditions/adhd-adults/" },
    { title: "CDC: ADHD in adults", url: "https://www.cdc.gov/adhd/about/adhd-in-adults.html" },
  ],
};
