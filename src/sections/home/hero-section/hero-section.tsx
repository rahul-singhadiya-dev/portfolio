import { Suspense } from "react";
import { RoleFilter } from "@/components/shared/roles/role-filter";
import { ResumeButton } from "@/components/shared/social/resume-button";
import { SocialLinks } from "@/components/shared/social/social-links";
import { HeroMeta } from "@/sections/home/hero-section/parts/hero-meta";
import { HeroPhoto } from "@/sections/home/hero-section/parts/hero-photo";
import { NameSlotRoll } from "@/sections/home/hero-section/parts/name-slot-roll";
import { PhraseCycler } from "@/sections/home/hero-section/parts/phrase-cycler";
import type {
  PublicDeveloperRole,
  PublicProfile,
  PublicSocialLink,
} from "@/types/portfolio.types";

type HeroSectionProps = {
  profile: PublicProfile;
  roles: readonly PublicDeveloperRole[];
  socialLinks: readonly PublicSocialLink[];
  hasResume: boolean;
};

function RoleFilterFallback() {
  return <div className="min-h-11 w-full" aria-hidden="true" />;
}

export function HeroSection({
  profile,
  roles,
  socialLinks,
  hasResume,
}: HeroSectionProps) {
  return (
    <section
      aria-label="Introduction"
      className="bg-background pt-12 pb-16 sm:pt-20 sm:pb-24"
    >
      <div className="mx-auto grid max-w-[768px] grid-cols-1 gap-8 px-4 sm:grid-cols-[11rem_minmax(0,1fr)] sm:items-start sm:gap-12 sm:px-6 lg:px-8">
        <div className="flex min-w-0 flex-col items-start gap-6">
          <HeroPhoto
            photoUrl={profile.photoUrl}
            fullName={profile.fullName}
            availability={profile.availability}
            availabilityLabel={profile.availabilityLabel}
          />
          <HeroMeta
            location={profile.location}
            email={profile.email}
            pronouns={profile.pronouns}
          />
        </div>

        <div className="flex min-w-0 flex-col gap-5">
          <NameSlotRoll fullName={profile.fullName} />

          {roles.length > 0 ? (
            <Suspense fallback={<RoleFilterFallback />}>
              <RoleFilter
                roles={roles}
                syncUrl
                layoutGroupId="home-hero"
                animateEntrance
              />
            </Suspense>
          ) : null}

          <div className="flex flex-col gap-3">
            <PhraseCycler phrases={profile.cyclingPhrases} />
            <p className="max-w-[48ch] text-base text-text-secondary sm:text-[17px]">
              {profile.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <SocialLinks links={socialLinks} email={profile.email} variant="outline" />
            <ResumeButton available={hasResume} />
          </div>
        </div>
      </div>
    </section>
  );
}
