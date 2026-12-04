import { Suspense } from "react";
import type { Metadata } from "next";
import { BackLink } from "@/components/back-link";
import { ProjectDetailSkeleton } from "@/components/project-detail-view/project-detail-skeleton";
import { buildPageMetadata } from "@/lib/metadata";
import { AdminShell } from "@/app/(admin)/_components/admin-shell/admin-shell";
import { AdminPreviewContent } from "@/app/(admin)/admin/preview/[slug]/_components/admin-preview-content";

export const metadata: Metadata = buildPageMetadata({
  title: "Project preview | RS",
  description: "Preview of a project on the RS portfolio.",
  noIndex: true,
});

export default function AdminPreviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <AdminShell
      topSlot={
        <BackLink href="/admin" label="Back to editor" useTransition={false} />
      }
    >
      <Suspense
        fallback={
          <div className="mx-auto max-w-[760px]">
            <ProjectDetailSkeleton />
          </div>
        }
      >
        <AdminPreviewContent params={params} />
      </Suspense>
    </AdminShell>
  );
}
