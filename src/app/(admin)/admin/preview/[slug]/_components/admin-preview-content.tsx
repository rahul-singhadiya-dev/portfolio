import { redirect } from "next/navigation";
import { EmptyState } from "@/components/empty-state";
import { ProjectDetailView } from "@/components/project-detail-view/project-detail-view";
import { getProjectBySlugAdmin } from "@/lib/data/uncached/admin-project";
import { getAdminSession } from "@/lib/data/uncached/admin-session";
import { DraftBanner } from "@/app/(admin)/_components/draft-badge";
import { parsePreviewParams } from "@/app/(admin)/admin/preview/[slug]/_lib/params";

export async function AdminPreviewContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const session = await getAdminSession();
  if (session.status === "unauthenticated") {
    redirect("/admin/login?from=admin");
  }
  if (session.status === "forbidden") {
    redirect("/admin/access-denied");
  }

  const slug = await parsePreviewParams(params);
  const project = slug ? await getProjectBySlugAdmin(slug) : null;

  if (!project) {
    return (
      <div className="mx-auto max-w-[760px]">
        <EmptyState
          title="Project not found."
          body="It may have been deleted. Go back to the editor to pick another one."
          actionLabel="Back to editor"
          actionHref="/admin"
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[760px]">
      <ProjectDetailView
        project={project}
        backHref="/admin"
        backLabel="Back to editor"
        useTransitionBack={false}
        bannerSlot={
          project.status === "DRAFT" ? (
            <DraftBanner projectId={project.id} />
          ) : undefined
        }
      />
    </div>
  );
}
