import type { LegalPage } from "./types";

// Each line describes something the code really does. Change what is stored or who receives it, and change this too.
export const privacyEn: LegalPage = {
  title: "Privacy",
  updatedOn: "2026-12-27",
  intro:
    "Sanad is a portfolio project, but the information you give it is real. Joining a circle can say something about your health, so this page tells you exactly what is kept, who can see it and how to have it removed.",
  sections: [
    {
      title: "Reading without an account",
      text: "Every circle, with its guide and posts, is open. You don’t need an account to read them.",
    },
    {
      title: "What an account keeps",
      points: [
        "Your pen name, your email, and your password in a scrambled form that can’t be read back.",
        "If you use Google, the ID Google gives your account and your email, and never your Google password.",
        "What you choose to add to your profile: an avatar, a few words, and up to three conditions.",
        "The circles you join.",
      ],
    },
    {
      title: "Who can see it",
      points: [
        "Signed-in people can see your pen name, your avatar and anything you add to your profile.",
        "They can also see the circles you’re in, unless you switch that off on your profile page. A small number of members’ avatars, without names, appear at the top of a circle.",
        "Nobody else on Sanad can see your email.",
      ],
    },
    {
      title: "The demo",
      text: "A demo account needs no email. It is deleted by itself 24 hours after it starts, together with everything in it.",
    },
    {
      title: "Cookies",
      text: "One cookie keeps you signed in for up to a week. Signing up with Google uses two more for a few minutes. There are no advertising or tracking cookies.",
    },
    {
      title: "Services that help run Sanad",
      text: "These companies handle your information only to do their part. It is never sold or used for ads.",
      points: [
        "MongoDB Atlas stores the database.",
        "Vercel and Render run the website and its server. Like most hosts, they keep short technical logs that can include your IP address.",
        "Resend delivers the emails about your account: confirming your address and changing your password.",
        "Google, only if you choose to sign in with it.",
      ],
    },
    {
      title: "Removing your information",
      text: "You can empty your profile and leave your circles at any time. To have the whole account deleted, get in touch from the email you joined with and it will be removed for good.",
    },
  ],
};

export const termsEn: LegalPage = {
  title: "Terms",
  updatedOn: "2026-12-27",
  intro: "Short, because Sanad is small. By creating an account you agree to these.",
  sections: [
    {
      title: "Not a medical service",
      text: "Sanad explains conditions so they’re easier to understand. It doesn’t diagnose or treat anything, and it isn’t a replacement for a doctor. If something worries you, talk to one. In an emergency, call your local emergency number.",
    },
    {
      title: "Where the guides come from",
      text: "The guides are written from public health sources, which are listed at the end of each one. They haven’t been reviewed by a clinician. If you find a mistake, please say so.",
    },
    {
      title: "Your account",
      points: [
        "Use a pen name that isn’t someone else’s, and keep names and profile text respectful.",
        "Don’t try to break into, overload or copy other people’s information from the site.",
        "An account that does these things can be removed.",
      ],
    },
    {
      title: "A project in progress",
      text: "Sanad is a portfolio project that is still being built. Parts of it will change, and it may be offline at times. It is free and comes without guarantees.",
    },
  ],
};
