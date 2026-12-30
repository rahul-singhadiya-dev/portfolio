import { Suspense } from "react";
import type { Metadata } from "next";
import { getAdminLinksData } from "@/lib/data/uncached/links/admin-links";
import { LinksEditorSection } from "@/sections/admin-links/links-editor-section/links-editor-section";
import { LinksEditorSectionSkeleton } from "@/sections/admin-links/links-editor-section/links-editor-section-skeleton";

export const metadata: Metadata = { title: "Links and resume" };

async function LinksEditorContent() {
  const data = await getAdminLinksData();
  return (
    <LinksEditorSection
      initialLinks={data.socialLinks}
      currentResumeFileName={data.resume?.fileName ?? null}
    />
  );
}

export default function AdminLinksPage() {
  return (
    <Suspense fallback={<LinksEditorSectionSkeleton />}>
      <LinksEditorContent />
    </Suspense>
  );
}
