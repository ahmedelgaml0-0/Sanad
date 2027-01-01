import type { CircleSlug } from "@/lib/circles";
import type { CirclePost } from "./types";

// Every claim here is also in the circle's guide, which lists the sources. Add it to the guide first, then here.
// One question and two shorter posts per circle, so the home grid always fills its rows.
export const postsEn: Record<CircleSlug, CirclePost[]> = {
  migraine: [
    {
      kind: "question",
      title: "What is an aura?",
      text: "It’s a stage some people go through during an attack: flashing lights, zigzag lines, or tingling and numbness. About 1 in 3 people with migraine have it.",
    },
    {
      kind: "tip",
      title: "Don’t skip meals",
      text: "Skipping meals, stress and tiredness are common triggers. Regular meals, plenty of water and enough sleep can help.",
    },
    {
      kind: "fact",
      title: "The headache is only one part",
      text: "Many people feel sick, can’t stand light or sound, or are worn out before and after an attack.",
    },
  ],
  "chronic-pain": [
    {
      kind: "tip",
      title: "Pace the good days too",
      text: "Spread tasks through the week and build up slowly, so one good day doesn’t turn into a bad few.",
    },
    {
      kind: "question",
      title: "Why does it still hurt if there’s no new damage?",
      text: "Pain is a warning signal. With long-term pain, the nervous system can stay on alert and keep sending that signal, even when nothing new is wrong. The pain is real.",
    },
    {
      kind: "fact",
      title: "Sleep and stress change how much it hurts",
      text: "Poor sleep and stress can make pain feel stronger, so small steps there can help too.",
    },
  ],
  "chronic-fatigue": [
    {
      kind: "question",
      title: "Why does the crash come later?",
      text: "In ME/CFS, symptoms get worse after activity, even after socialising or studying. But it often happens hours or days later, so it’s easy to overdo things without noticing.",
    },
    {
      kind: "fact",
      title: "There’s no single test for it",
      text: "Doctors diagnose ME/CFS from the symptoms, after ruling out other conditions that could cause them.",
    },
    {
      kind: "tip",
      title: "Rest before you’re exhausted",
      text: "Plan the day around the energy you have, not the tasks waiting for you.",
    },
  ],
  "crohns-ibd": [
    {
      kind: "fact",
      title: "A flare-up can last days or months",
      text: "Symptoms usually come and go. The calmer times in between are called remission.",
    },
    {
      kind: "tip",
      title: "Know the toilets before you go",
      text: "Checking where they are before an outing can take a lot of the worry away.",
    },
    {
      kind: "question",
      title: "I feel fine. Do I still need my medicine?",
      text: "Yes, keep taking it as prescribed. Doing that even when you feel well lowers the chance of a flare-up. Talk to your care team before you change anything.",
    },
  ],
  adhd: [
    {
      kind: "fact",
      title: "It’s not only for children",
      text: "ADHD starts in childhood, but it often carries on, and many people are first diagnosed as adults.",
    },
    {
      kind: "question",
      title: "If I can focus on things I like, can it still be ADHD?",
      text: "Yes. Long tasks are hard to finish unless they’re interesting, so the same person can lose an afternoon to one thing and struggle to start another. It isn’t about effort.",
    },
    {
      kind: "tip",
      title: "Ask for it in writing",
      text: "Written instructions as well as spoken ones mean nothing depends on remembering it all.",
    },
  ],
  "piles-fissures": [
    {
      kind: "question",
      title: "Is it piles or a fissure?",
      text: "Piles are swollen blood vessels, often itchy or lumpy. A fissure is a small tear: sharp pain when you poo, then burning that can last for hours. Both can bleed, and bleeding should always be checked.",
    },
    {
      kind: "tip",
      title: "Put your feet on a small stool",
      text: "It puts your body in an easier position to go, so there’s less pushing.",
    },
    {
      kind: "fact",
      title: "Your doctor has heard it before",
      text: "Both are common, and doctors and pharmacists see them all the time. There’s nothing to be embarrassed about.",
    },
  ],
  obesity: [
    {
      kind: "tip",
      title: "Ask about your medicines",
      text: "Some medicines can add weight. Don’t stop one yourself; ask your doctor if there’s another option.",
    },
    {
      kind: "fact",
      title: "Genes are part of it",
      text: "They can influence how hungry you feel, how soon you feel full, and where your body stores fat.",
    },
    {
      kind: "question",
      title: "Why does the weight come back?",
      text: "Because the body defends it. When someone eats less, hormones raise their appetite and the body uses less energy. Both push the weight back up. That’s biology, not weak will.",
    },
  ],
  endometriosis: [
    {
      kind: "fact",
      title: "An answer can take years",
      text: "On average it takes 4 to 12 years to be diagnosed, because the symptoms look like other conditions.",
    },
    {
      kind: "question",
      title: "Isn’t period pain just normal?",
      text: "Some discomfort is common. Pain that keeps you from work, study or your normal day isn’t something to put up with. It’s a good reason to see a doctor.",
    },
    {
      kind: "tip",
      title: "Write it down first",
      text: "Note when it hurts, how much, and what it stopped you doing. It makes the first appointment easier.",
    },
  ],
};
