import type { CircleSlug } from "@/lib/circles";

// What a circle holds: things that worked (tip), things people ask (question), and published findings (research).
// Research must carry a source link; the backend will enforce it, not just the form.
export type PostType = "tip" | "question" | "research";

// A post as previewed on the landing page.
export type PostPreview = {
  id: string;
  type: PostType;
  title: string;
  excerpt: string;
  author: {
    penName: string;
    avatarUrl: string | null; // null → show initials
  };
  circle: CircleSlug;
  helpfulCount: number;
  sourceUrl: string | null;
};
