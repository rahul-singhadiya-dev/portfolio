import type { Metadata } from "next";
import { AvailabilityBadge } from "@/components/shared/profile/availability-badge";
import { ResumeButton } from "@/components/shared/social/resume-button";
import { getPublicSiteContent } from "@/lib/data/cached/content/site-content";
import { getPublicResume } from "@/lib/data/cached/links/resume";
import { listPublicSocialLinks } from "@/lib/data/cached/links/social-links";
import { getPublicProfile } from "@/lib/data/cached/profile/profile";
import { ContactLinksSection } from "@/sections/contact/contact-links-section/contact-links-section";

export const metadata: Metadata = {
  title: { absolute: "Contact Rahul Singhadiya" },
  description:
    "Email or message Rahul Singhadiya on LinkedIn or GitHub, and download his resume.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const [profile, links, resume, content] = await Promise.all([
    getPublicProfile(),
    listPublicSocialLinks(),
    getPublicResume(),
    getPublicSiteContent(),
  ]);

  const email = profile?.email ?? "rahul@example.com";
  const availability = profile?.availability ?? "OPEN_TO_WORK";
  const availabilityLabel = profile?.availabilityLabel ?? "Open to work";

  return (
    <div className="bg-background pt-10 pb-20 sm:pt-16 sm:pb-24">
      <div className="mx-auto max-w-[768px] px-4 sm:px-6 lg:px-8">
        <AvailabilityBadge status={availability} label={availabilityLabel} />
      </div>
      <ContactLinksSection
        heading={content["contact.heading"]}
        intro={content["contact.intro"]}
        email={email}
        links={links}
        as="h1"
        standalone
      />
      <div className="mx-auto max-w-[768px] px-4 sm:px-6 lg:px-8">
        <ResumeButton available={Boolean(resume)} />
      </div>
    </div>
  );
}
