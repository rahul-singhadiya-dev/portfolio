import type { Metadata } from "next";
import { getPublicSiteContent } from "@/lib/data/cached/content/site-content";
import { listPublicDeveloperRoles } from "@/lib/data/cached/developer-roles/developer-roles";
import { listPublishedProjects } from "@/lib/data/cached/projects/projects";
import { ProjectListSection } from "@/sections/projects/project-list-section/project-list-section";

export const metadata: Metadata = {
  title: { absolute: "Projects by Rahul Singhadiya" },
  description:
    "Full-stack, data, backend, cloud, and API projects by Rahul Singhadiya, with code and live demo links.",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage() {
  const [roles, projects, content] = await Promise.all([
    listPublicDeveloperRoles(),
    listPublishedProjects(),
    getPublicSiteContent(),
  ]);

  return (
    <ProjectListSection
      heading={content["projects.heading"]}
      intro={content["projects.intro"]}
      roles={roles}
      projects={projects}
    />
  );
}
