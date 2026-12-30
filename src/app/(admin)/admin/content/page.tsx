import { Suspense } from "react";
import type { Metadata } from "next";
import { getAdminSiteContent } from "@/lib/data/uncached/content/admin-content";
import { ContentEditorSection } from "@/sections/admin-content/content-editor-section/content-editor-section";
import { ContentEditorSectionSkeleton } from "@/sections/admin-content/content-editor-section/content-editor-section-skeleton";

export const metadata: Metadata = { title: "Site content" };

async function ContentEditorContent() {
  const entries = await getAdminSiteContent();
  return <ContentEditorSection entries={entries} />;
}

export default function AdminContentPage() {
  return (
    <Suspense fallback={<ContentEditorSectionSkeleton />}>
      <ContentEditorContent />
    </Suspense>
  );
}
