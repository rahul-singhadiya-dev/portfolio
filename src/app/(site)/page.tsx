import type { Metadata } from "next";
import { getHomeContent } from "@/lib/data/cached/home";
import { buildPageMetadata, getSiteUrl, serializeJsonLd } from "@/lib/metadata";
import { HeroSection } from "@/app/(site)/_components/hero-section";
import { SelectedProjectsSection } from "@/app/(site)/_components/selected-projects-section";
import { SkillsSection } from "@/app/(site)/_components/skills-section";

export const metadata: Metadata = buildPageMetadata({
  title: "Rahul Singhadiya | Full-Stack Developer",
  description:
    "Portfolio of Rahul Singhadiya, a full-stack developer building web platforms, REST APIs, and cloud services. See his projects and download his resume.",
  canonical: "/",
});

export default async function HomePage() {
  const { profile, featuredProjects, skills, socialLinks } =
    await getHomeContent();

  const resolvedProfile = profile ?? {
    name: "Rahul Singhadiya",
    role: "Full-Stack Developer",
    description:
      "Fresh BCA graduate who builds full-stack web apps: clean APIs, fast pages, and cloud deployments I can show you.",
    location: null,
    pronouns: null,
    photoUrl: null,
    photoAlt: null,
    typingPhrases: [
      "BUILDING WEB PLATFORMS",
      "REST APIS",
      "CLOUD SERVICES",
      "MEDIA APPS",
    ],
    availabilityEnabled: true,
    availabilityText: "Open to work",
    resumeUrl: null,
  };

  const sameAs = socialLinks
    .filter((link) => link.platform !== "EMAIL")
    .map((link) => link.url);

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: resolvedProfile.name,
    jobTitle: resolvedProfile.role,
    url: getSiteUrl(),
    ...(resolvedProfile.photoUrl ? { image: resolvedProfile.photoUrl } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(personJsonLd) }}
      />
      <HeroSection
        profile={resolvedProfile}
        socialLinks={socialLinks}
        resumeHref={resolvedProfile.resumeUrl ? "/resume" : null}
      />
      <SelectedProjectsSection projects={featuredProjects} />
      <SkillsSection skills={skills} />
    </>
  );
}
