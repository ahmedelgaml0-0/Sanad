import type { AuthUser } from "@/types/auth";
import type { Circle } from "@/types/circle";

// The three ways someone can look at a circle; most of the page's choices hang on this one value.
export type Viewer = "visitor" | "signedIn" | "member";

export const viewerOf = (user: AuthUser | null, circle: Circle): Viewer => (!user ? "visitor" : circle.joined ? "member" : "signedIn");
