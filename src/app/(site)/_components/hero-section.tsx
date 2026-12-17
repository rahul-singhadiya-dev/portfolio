import {
  ProfileCard,
  type ProfileCardData,
} from "@/app/(site)/_components/profile-card/profile-card";
import type { SocialLinkItem } from "@/app/(site)/_components/social-icon-bar";

export function HeroSection({
  profile,
  socialLinks,
  resumeHref,
}: {
  profile: ProfileCardData;
  socialLinks: SocialLinkItem[];
  resumeHref: string | null;
}) {
  return (
    <section aria-label="Introduction">
      <ProfileCard
        profile={profile}
        socialLinks={socialLinks}
        resumeHref={resumeHref}
      />
    </section>
  );
}
