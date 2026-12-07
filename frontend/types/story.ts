// A story in the signed-in home feed. "viewer" is what the signed-in person has already done to it.
export type FeedStory = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  createdAt: string; // ISO date
  author: {
    penName: string;
    avatarUrl: string | null;
  };
  circle: {
    name: string;
    slug: string;
  };
  imageUrl: string | null;
  reactions: {
    relate: number;
    support: number;
  };
  commentCount: number;
  viewer: {
    relates: boolean;
    supports: boolean;
    saved: boolean;
  };
};

export type ReactionKind = "relate" | "support";
