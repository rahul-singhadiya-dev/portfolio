import { Suspense } from "react";
import type { Metadata } from "next";
import { getAdminAboutData } from "@/lib/data/uncached/about/admin-about";
import { AboutEditorSection } from "@/sections/admin-about/about-editor-section/about-editor-section";
import { AboutEditorSectionSkeleton } from "@/sections/admin-about/about-editor-section/about-editor-section-skeleton";

export const metadata: Metadata = { title: "About" };

function toDateInput(value: Date): string {
  return value.toISOString().slice(0, 10);
}

async function AboutEditorContent() {
  const data = await getAdminAboutData();

  return (
    <AboutEditorSection
      education={data.education}
      timelineEntries={data.timelineEntries.map((item) => ({
        ...item,
        happenedOn: toDateInput(item.happenedOn),
      }))}
      certificates={data.certificates.map((item) => ({
        ...item,
        issuedOn: toDateInput(item.issuedOn),
      }))}
      projects={data.projects}
    />
  );
}

export default function AdminAboutPage() {
  return (
    <Suspense fallback={<AboutEditorSectionSkeleton />}>
      <AboutEditorContent />
    </Suspense>
  );
}
