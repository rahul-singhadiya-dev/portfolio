import { Suspense } from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import { AdminShell } from "@/app/(admin)/_components/admin-shell/admin-shell";
import { PanelSkeleton } from "@/app/(admin)/_components/panel-skeleton";
import { AdminDashboardContent } from "@/app/(admin)/admin/_components/admin-dashboard-content";

export const metadata: Metadata = buildPageMetadata({
  title: "Admin | RS",
  description:
    "Edit the profile, about page, projects, skills, and social links of the RS portfolio.",
  canonical: "/admin",
  noIndex: true,
});

export default function AdminDashboardPage() {
  return (
    <AdminShell showSettingsLink>
      <Suspense fallback={<PanelSkeleton rows={5} />}>
        <AdminDashboardContent />
      </Suspense>
    </AdminShell>
  );
}
