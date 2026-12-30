import { Suspense } from "react";
import type { Metadata } from "next";
import { getAdminMissingContent } from "@/lib/data/uncached/overview/missing-content";
import { AdminOverviewSection } from "@/sections/admin-overview/admin-overview-section/admin-overview-section";
import { AdminOverviewSectionSkeleton } from "@/sections/admin-overview/admin-overview-section/admin-overview-section-skeleton";

export const metadata: Metadata = {
  title: "Overview",
};

async function OverviewContent() {
  const missingItems = await getAdminMissingContent();
  return <AdminOverviewSection missingItems={missingItems} />;
}

export default function AdminOverviewPage() {
  return (
    <Suspense fallback={<AdminOverviewSectionSkeleton />}>
      <OverviewContent />
    </Suspense>
  );
}
