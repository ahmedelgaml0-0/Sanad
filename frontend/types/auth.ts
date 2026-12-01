// What the API returns about the signed-in person. Never includes the password or email of others.
import type { AvatarKey } from "@/lib/avatars";

export type AuthUser = {
  id: string;
  penName: string;
  email: string | null; // null for demo accounts
  avatar: AvatarKey;
  isDemo: boolean;
  emailVerified: boolean;
};

export type SignUpInput = {
  penName: string;
  email: string;
  password: string;
};

export type GoogleSignUpInput = {
  penName: string;
};

export type ForgotPasswordInput = {
  email: string;
};

export type ResetPasswordInput = {
  token: string;
  password: string;
};

export type SignInInput = {
  email: string;
  password: string;
};
