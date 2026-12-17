import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/api/auth.server";
import { getProfile } from "@/lib/api/profile.server";
import { routes } from "@/lib/routes";
import { PageContainer } from "../../_components/PageContainer";
import { CirclesCard } from "../../_components/profile/CirclesCard";
import { ProfileHeader } from "../../_components/profile/ProfileHeader";
import { StoriesSection } from "../../_components/profile/StoriesSection";

export async function generateMetadata({ params }: PageProps<"/u/[id]">): Promise<Metadata> {
  const profile = await getProfile((await params).id);
  return { title: profile?.penName };
}

export default async function UserProfilePage({ params }: PageProps<"/u/[id]">) {
  const { id } = await params;
  const me = await getCurrentUser();
  // Your own id here gets your own page, with its edit button and private settings.
  if (me?.id === id) redirect(routes.profile);

  const profile = await getProfile(id);
  if (!profile) notFound();

  return (
    <PageContainer className="flex max-w-5xl! flex-col gap-5 pt-6 pb-28 md:pt-12 md:pb-14">
      <ProfileHeader profile={profile} />
      {/* null: they chose to keep their circles private, so the card isn't shown at all. */}
      {profile.circles && <CirclesCard circles={profile.circles} name={profile.penName} />}
      <StoriesSection name={profile.penName} own={false} />
    </PageContainer>
  );
}
