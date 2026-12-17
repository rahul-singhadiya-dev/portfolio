import { BackLink } from "@/components/back-link";
import { AdminShell } from "@/app/(admin)/_components/admin-shell/admin-shell";
import { SettingsSkeleton } from "@/app/(admin)/admin/settings/_components/settings-skeleton";

export default function AdminSettingsLoading() {
  return (
    <AdminShell
      topSlot={
        <BackLink href="/admin" label="Back to editor" useTransition={false} />
      }
    >
      <h1 className="t-h2 mb-6 text-text-primary">Settings</h1>
      <SettingsSkeleton />
    </AdminShell>
  );
}
