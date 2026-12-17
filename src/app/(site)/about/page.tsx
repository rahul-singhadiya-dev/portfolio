import type { Metadata } from "next";
import { getAbout } from "@/lib/data/cached/about";
import { getHomeContent } from "@/lib/data/cached/home";
import { buildPageMetadata, getSiteUrl, serializeJsonLd } from "@/lib/metadata";
import { buildRoleSkillGroups } from "@/lib/role-skills";
import { Reveal } from "@/components/reveal";
import { PageIntro } from "@/app/(site)/_components/page-intro";
import { AboutBioSection } from "@/app/(site)/about/_components/about-bio-section";
import { AboutResumeSection } from "@/app/(site)/about/_components/about-resume-section";
import { AboutTimelineSection } from "@/app/(site)/about/_components/about-timeline-section";
import { SkillExplorer } from "@/app/(site)/about/_components/skill-explorer";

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
  const roleSkillGroups = buildRoleSkillGroups(profile?.role, skills);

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
      {skills.length > 0 ? (
        <section aria-labelledby="skills-heading" className="mt-20 sm:mt-24">
          <Reveal variant="line">
            <h2 id="skills-heading" className="t-h2 text-text-primary">
              Skills
            </h2>
          </Reveal>
          <div className="mt-6">
            <SkillExplorer categories={roleSkillGroups} />
          </div>
        </section>
      ) : null}
      <AboutResumeSection
        resumeUrl={profile?.resumeUrl ?? null}
        fileName={profile?.resumeFileName ?? null}
      />
      <AboutTimelineSection items={timeline} />
    </>
  );
}
