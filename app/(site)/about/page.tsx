import type { Metadata } from "next";
import { getAbout } from "@/lib/data/cached/about";
import { getHomeContent } from "@/lib/data/cached/home";
import { buildPageMetadata, getSiteUrl, serializeJsonLd } from "@/lib/metadata";
import { PageIntro } from "@/app/(site)/_components/page-intro";
import { SkillsSection } from "@/app/(site)/_components/skills-section";
import { AboutBioSection } from "@/app/(site)/about/_components/about-bio-section";
import { AboutResumeSection } from "@/app/(site)/about/_components/about-resume-section";
import { AboutTimelineSection } from "@/app/(site)/about/_components/about-timeline-section";

export const metadata: Metadata = buildPageMetadata({
  title: "About Rahul Singhadiya | Full-Stack Developer",
  description:
    "Rahul Singhadiya is a full-stack developer and recent BCA graduate. Read his background, education, and what he likes to build.",
  canonical: "/about",
});

const DEFAULT_BIO = [
  "I'm Rahul Singhadiya, a full-stack developer. I recently finished my Bachelor of Computer Applications (BCA), and I build web apps from the database to the interface.",
  "I like clear code, small features that work, and shipping projects people can open and use.",
].join("\n\n");

export default async function AboutPage() {
  const [{ about, timeline }, { profile, skills }] = await Promise.all([
    getAbout(),
    getHomeContent(),
  ]);
  const bio = about?.bio ?? DEFAULT_BIO;
  const siteUrl = getSiteUrl();

  const profilePageJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${siteUrl}/about`,
    mainEntity: {
      "@type": "Person",
      name: "Rahul Singhadiya",
      jobTitle: "Full-Stack Developer",
      url: siteUrl,
      ...(about?.photoUrl ? { image: about.photoUrl } : {}),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(profilePageJsonLd) }}
      />
      <PageIntro title="About Rahul Singhadiya" />
      <AboutBioSection
        bio={bio}
        photoUrl={about?.photoUrl ?? null}
        photoAlt={about?.photoAlt ?? null}
      />
      <SkillsSection skills={skills} />
      <AboutResumeSection
        resumeUrl={profile?.resumeUrl ?? null}
        fileName={profile?.resumeFileName ?? null}
      />
      <AboutTimelineSection items={timeline} />
    </>
  );
}
