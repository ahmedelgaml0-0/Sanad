import type { PostPreview } from "@/types/post";

// Stand-in posts until the posts endpoint exists. Delete this file once it does.
// User-written content (titles, excerpts, pen names) is never translated, so it lives here, not in messages/.
// The research example points at a real document: invented "breakthroughs" have no place on a health site, even as filler.

export const featuredPostsMock: PostPreview[] = [
  {
    id: "p1",
    type: "tip",
    title: "Plan the route, not just the outing",
    excerpt: "Before a day out I check where the toilets are along the way. It sounds small, but it turned “maybe I’ll stay home” into “let’s go”.",
    author: { penName: "Maya", avatarUrl: "/images/landing/avatar-1.webp" },
    circle: "crohns-ibd",
    helpfulCount: 214,
    sourceUrl: null,
  },
  {
    id: "p2",
    type: "question",
    title: "How do you pace a full workday?",
    excerpt: "I do fine until about 2pm, then I crash. For those of you who work full days, how do you split up the hard tasks?",
    author: { penName: "Omar", avatarUrl: "/images/landing/avatar-2.webp" },
    circle: "chronic-pain",
    helpfulCount: 76,
    sourceUrl: null,
  },
  {
    id: "p3",
    type: "research",
    title: "The NICE guideline on ME/CFS, in plain words",
    excerpt: "The UK guideline changed how ME/CFS care is approached. I summarised the parts about energy management and what to ask your doctor.",
    author: { penName: "Lina", avatarUrl: "/images/landing/avatar-3.webp" },
    circle: "chronic-fatigue",
    helpfulCount: 163,
    sourceUrl: "https://www.nice.org.uk/guidance/ng206",
  },
];
