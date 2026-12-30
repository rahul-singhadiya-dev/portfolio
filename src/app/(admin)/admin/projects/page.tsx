import { Suspense } from "react";
import type { Metadata } from "next";
import { listAdminProjects } from "@/lib/data/uncached/projects/admin-projects";
import { AdminProjectListSection } from "@/sections/admin-projects/admin-project-list-section/admin-project-list-section";
import { AdminProjectListSectionSkeleton } from "@/sections/admin-projects/admin-project-list-section/admin-project-list-section-skeleton";

export const metadata: Metadata = { title: "Projects" };

async function AdminProjectsContent() {
  const projects = await listAdminProjects();
  return <AdminProjectListSection initialProjects={projects} />;
}

export default function AdminProjectsPage() {
  return (
    <Suspense fallback={<AdminProjectListSectionSkeleton />}>
      <AdminProjectsContent />
    </Suspense>
  );
}
