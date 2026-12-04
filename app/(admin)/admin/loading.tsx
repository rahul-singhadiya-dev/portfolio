import { AdminShell } from "@/app/(admin)/_components/admin-shell/admin-shell";
import { PanelSkeleton } from "@/app/(admin)/_components/panel-skeleton";

export default function AdminDashboardLoading() {
  return (
    <AdminShell>
      <div className="mb-6 h-8 w-44 rounded-[var(--radius-field)] bg-surface animate-skeleton-pulse" />
      <PanelSkeleton rows={5} />
    </AdminShell>
  );
}
