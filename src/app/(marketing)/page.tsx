import type { Metadata } from "next";
import { getPublicSiteContent } from "@/lib/data/cached/content/site-content";
import { listPublicDeveloperRoles } from "@/lib/data/cached/developer-roles/developer-roles";
import { getPublicResume } from "@/lib/data/cached/links/resume";
import { listPublicSocialLinks } from "@/lib/data/cached/links/social-links";
import { getPublicProfile } from "@/lib/data/cached/profile/profile";
import { listPublishedProjects } from "@/lib/data/cached/projects/projects";
import { listPublicSkills } from "@/lib/data/cached/skills/skills";
import { ContactLinksSection } from "@/sections/contact/contact-links-section/contact-links-section";
import { FeaturedProjectsSection } from "@/sections/home/featured-projects-section/featured-projects-section";
import { HeroSection } from "@/sections/home/hero-section/hero-section";
import { SkillsSection } from "@/sections/home/skills-section/skills-section";
import type { PublicProfile } from "@/types/portfolio.types";

export const metadata: Metadata = {
  title: { absolute: "Rahul Singhadiya: developer and BCA graduate" },
  description:
    "See Rahul Singhadiya's projects and skills by developer role, download his resume, and get in touch.",
  alternates: { canonical: "/" },
};

const FALLBACK_PROFILE: PublicProfile = {
  id: "fallback",
  fullName: "Rahul Singhadiya",
  photoUrl: null,
  location: "India",
  email: "rahul@example.com",
  pronouns: null,
  description: "I build web platforms and APIs. Pick a role to see proof.",
  cyclingPhrases: [
    "BUILDING WEB PLATFORMS",
    "REST APIS",
    "CLOUD SERVICES",
    "MEDIA APPS",
  ],
  availability: "OPEN_TO_WORK",
  availabilityLabel: "Open to work",
};

export default async function HomePage() {
  const [profile, roles, skills, projects, socialLinks, resume, content] =
    await Promise.all([
      getPublicProfile(),
      listPublicDeveloperRoles(),
      listPublicSkills(),
      listPublishedProjects(),
      listPublicSocialLinks(),
      getPublicResume(),
      getPublicSiteContent(),
    ]);

  const activeProfile = profile ?? FALLBACK_PROFILE;
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
  const personJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Person",
    name: activeProfile.fullName,
    url: siteUrl,
    email: `mailto:${activeProfile.email}`,
    description: activeProfile.description,
    sameAs: socialLinks.map((link) => link.url),
  }).replace(/</g, "\\u003c");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: personJsonLd }}
      />
      <HeroSection
        profile={activeProfile}
        roles={roles}
        socialLinks={socialLinks}
        hasResume={Boolean(resume)}
      />
      <SkillsSection
        heading={content["home.skillsHeading"]}
        intro={content["home.skillsIntro"]}
        roles={roles}
        skills={skills}
      />
      <FeaturedProjectsSection
        heading={content["home.projectsHeading"]}
        intro={content["home.projectsIntro"]}
        projects={projects}
      />
      <ContactLinksSection
        heading={content["home.contactHeading"]}
        intro={content["home.contactIntro"]}
        email={activeProfile.email}
        links={socialLinks}
      />
    </>
  );
}
