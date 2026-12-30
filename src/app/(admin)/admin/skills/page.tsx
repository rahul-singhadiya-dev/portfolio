import { Suspense } from "react";
import type { Metadata } from "next";
import { listAdminDeveloperRoles } from "@/lib/data/uncached/developer-roles/admin-developer-roles";
import { listAdminSkills } from "@/lib/data/uncached/skills/admin-skills";
import { SkillsEditorSection } from "@/sections/admin-skills/skills-editor-section/skills-editor-section";
import { SkillsEditorSectionSkeleton } from "@/sections/admin-skills/skills-editor-section/skills-editor-section-skeleton";

export const metadata: Metadata = { title: "Skills and roles" };

async function SkillsEditorContent() {
  const [roles, skills] = await Promise.all([
    listAdminDeveloperRoles(),
    listAdminSkills(),
  ]);
  return <SkillsEditorSection initialRoles={roles} initialSkills={skills} />;
}

export default function AdminSkillsPage() {
  return (
    <Suspense fallback={<SkillsEditorSectionSkeleton />}>
      <SkillsEditorContent />
    </Suspense>
  );
}
