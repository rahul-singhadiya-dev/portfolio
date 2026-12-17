import { BackLink } from "@/components/back-link";
import { ProjectDetailSkeleton } from "@/components/project-detail-view/project-detail-skeleton";
import { AdminShell } from "@/app/(admin)/_components/admin-shell/admin-shell";

export default function AdminPreviewLoading() {
  return (
    <AdminShell
      topSlot={
        <BackLink href="/admin" label="Back to editor" useTransition={false} />
      }
    >
      <div className="mx-auto max-w-[760px]">
        <ProjectDetailSkeleton />
      </div>
    </AdminShell>
  );
}
