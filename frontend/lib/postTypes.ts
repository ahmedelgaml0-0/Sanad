import type { PostType } from "@/types/post";

// One tint per post type, used everywhere a type appears (pills, composer chips, filters), so a type is
// recognisable by colour as well as by its label. The label always stays: colour alone never carries meaning.
export const postTypeStyles: Record<PostType, string> = {
  tip: "bg-sage-tint text-forest",
  question: "bg-peach text-peach-ink",
  research: "bg-sun/50 text-ink",
};
