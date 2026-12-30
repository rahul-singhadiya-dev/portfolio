import type { Metadata } from "next";
import { listPublicCertificates } from "@/lib/data/cached/about/certificates";
import { listPublicEducation } from "@/lib/data/cached/about/education";
import { listPublicTimelineEntries } from "@/lib/data/cached/about/timeline-entries";
import { getPublicSiteContent } from "@/lib/data/cached/content/site-content";
import { listPublicDeveloperRoles } from "@/lib/data/cached/developer-roles/developer-roles";
import { getPublicResume } from "@/lib/data/cached/links/resume";
import { AboutIntroSection } from "@/sections/about/about-intro-section/about-intro-section";
import { CertificatesSection } from "@/sections/about/certificates-section/certificates-section";
import { EducationSection } from "@/sections/about/education-section/education-section";
import { RoleFocusSection } from "@/sections/about/role-focus-section/role-focus-section";
import { TimelineSection } from "@/sections/about/timeline-section/timeline-section";

export const metadata: Metadata = {
  title: { absolute: "About Rahul Singhadiya: BCA graduate and developer" },
  description:
    "Education, timeline, and the developer roles Rahul Singhadiya works in, with links to the projects behind each.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const [content, roles, education, timeline, certificates, resume] =
    await Promise.all([
      getPublicSiteContent(),
      listPublicDeveloperRoles(),
      listPublicEducation(),
      listPublicTimelineEntries(),
      listPublicCertificates(),
      getPublicResume(),
    ]);

  return (
    <>
      <AboutIntroSection
        heading={content["about.heading"]}
        bio={content["about.bio"]}
        hasResume={Boolean(resume)}
      />
      <RoleFocusSection
        heading={content["about.rolesHeading"]}
        intro={content["about.rolesIntro"]}
        roles={roles}
      />
      <EducationSection
        heading={content["about.educationHeading"]}
        entries={education}
      />
      <TimelineSection
        heading={content["about.timelineHeading"]}
        intro={content["about.timelineIntro"]}
        entries={timeline}
      />
      <CertificatesSection
        heading={content["about.certificatesHeading"]}
        certificates={certificates}
      />
    </>
  );
}
