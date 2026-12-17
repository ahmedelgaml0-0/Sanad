import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { getMyProfile } from "@/lib/api/profile.server";
import { PageContainer } from "../_components/PageContainer";
import { CirclesCard } from "../_components/profile/CirclesCard";
import { ProfileHeader } from "../_components/profile/ProfileHeader";
import { StoriesSection } from "../_components/profile/StoriesSection";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("app.profile");
  return { title: t("metaTitle") };
}

export default async function MyProfilePage() {
  const profile = await getMyProfile();

  return (
    <PageContainer className="flex max-w-5xl! flex-col gap-5 pt-6 pb-28 md:pt-12 md:pb-14">
      <ProfileHeader profile={profile} />
      <CirclesCard circles={profile.circles ?? []} name={profile.penName} showCircles={profile.showCircles} />
      <StoriesSection name={profile.penName} own />
    </PageContainer>
  );
}
