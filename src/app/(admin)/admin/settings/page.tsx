import { Suspense } from "react";
import type { Metadata } from "next";
import { BackLink } from "@/components/back-link";
import { buildPageMetadata } from "@/lib/metadata";
import { AdminShell } from "@/app/(admin)/_components/admin-shell/admin-shell";
import { OfflineBanner } from "@/app/(admin)/_components/offline-banner";
import { AdminSettingsContent } from "@/app/(admin)/admin/settings/_components/admin-settings-content";
import { SettingsSkeleton } from "@/app/(admin)/admin/settings/_components/settings-skeleton";

export const metadata: Metadata = buildPageMetadata({
  title: "Settings | RS",
  description: "Export your content and manage your session on the RS portfolio.",
  canonical: "/admin/settings",
  noIndex: true,
});

export default function AdminSettingsPage() {
  return (
    <AdminShell
      topSlot={
        <BackLink href="/admin" label="Back to editor" useTransition={false} />
      }
    >
      <OfflineBanner />
      <h1 className="t-h2 mb-6 text-text-primary">Settings</h1>
      <Suspense fallback={<SettingsSkeleton />}>
        <AdminSettingsContent />
      </Suspense>
    </AdminShell>
  );
}
