import { cacheLife } from "next/cache";
import type { PostPreview } from "@/types/post";
import { featuredPostsMock } from "./mocks/landing";

// The landing page shows the same public data to every visitor, so it is cached
// instead of fetched per request. When the endpoint exists, only the return line changes.
export async function getFeaturedPosts(): Promise<PostPreview[]> {
  "use cache";
  cacheLife("minutes");
  // Later: the most helpful recent posts, from GET /posts/featured.
  return featuredPostsMock;
}
