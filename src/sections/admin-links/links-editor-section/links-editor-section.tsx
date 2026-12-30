"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { deleteSocialLinkAction } from "@/actions/links/delete-social-link.action";
import { reorderSocialLinksAction } from "@/actions/links/reorder-social-links.action";
import { EmptyState } from "@/components/feedback/empty-state";
import { ConfirmDeleteDialog } from "@/components/shared/admin/confirm-delete-dialog";
import { SortableList } from "@/components/shared/admin/sortable-list";
import { SectionHeading } from "@/components/shared/content/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { ResumeUploader } from "@/sections/admin-links/links-editor-section/parts/resume-uploader";
import {
  SocialLinkForm,
  type SocialLinkFormValues,
} from "@/sections/admin-links/links-editor-section/parts/social-link-form";
import type { SocialPlatformType } from "@/types/portfolio.types";

type AdminSocialLink = {
  id: string;
  platform: SocialPlatformType;
  label: string;
  url: string;
  isVisible: boolean;
};

export function LinksEditorSection({
  initialLinks,
  currentResumeFileName,
}: {
  initialLinks: readonly AdminSocialLink[];
  currentResumeFileName: string | null;
}) {
  const router = useRouter();
  const [optimisticLinks, setOptimisticLinks] = useState<AdminSocialLink[] | null>(null);
  const links = optimisticLinks ?? initialLinks;
  const [editing, setEditing] = useState<SocialLinkFormValues | null>(null);
  const [pending, startTransition] = useTransition();

  function refreshAndClose() {
    setEditing(null);
    setOptimisticLinks(null);
    router.refresh();
  }

  function handleReorder(next: AdminSocialLink[]) {
    setOptimisticLinks(next);
    startTransition(async () => {
      const res = await reorderSocialLinksAction({
        orderedIds: next.map((item) => item.id),
      });
      if (!res.ok) {
        setOptimisticLinks(null);
        toast.error(res.error.message);
        return;
      }
      toast.success("Link order saved");
      setOptimisticLinks(null);
      router.refresh();
    });
  }

  return (
    <div className="flex flex-col gap-8">
      <SectionHeading title="Links and resume" as="h1" />

      <ResumeUploader currentFileName={currentResumeFileName} />

      <section className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-[20px] font-semibold text-text-primary">
            Social links
          </h2>
          <Button
            type="button"
            variant="primary"
            size="sm"
            onClick={() =>
              setEditing({ platform: "GITHUB", label: "", url: "", isVisible: true })
            }
          >
            Add link
          </Button>
        </div>

        {links.length === 0 ? (
          <EmptyState message="No social links yet." />
        ) : (
          <SortableList
            items={links}
            disabled={pending}
            onReorder={handleReorder}
            renderItem={(link, controls) => (
              <div className="flex flex-col gap-3 border-b border-border py-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <span className="font-display text-base font-semibold text-text-primary">
                      {link.label}
                    </span>
                    <Badge variant="outline" className="text-[12px]">
                      {link.isVisible ? "Visible" : "Hidden"}
                    </Badge>
                  </div>
                  <p className="truncate text-[13px] text-text-secondary">{link.url}</p>
                </div>
                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  {controls}
                  <Button asChild variant="quiet" size="sm">
                    <a href={link.url} target="_blank" rel="noopener noreferrer">
                      Test link
                    </a>
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      setEditing({
                        id: link.id,
                        platform: link.platform,
                        label: link.label,
                        url: link.url,
                        isVisible: link.isVisible,
                      })
                    }
                  >
                    Edit
                  </Button>
                  <ConfirmDeleteDialog
                    itemName={link.label}
                    onConfirm={async () => {
                      const res = await deleteSocialLinkAction(link.id);
                      if (!res.ok) {
                        toast.error(res.error.message);
                        return;
                      }
                      setOptimisticLinks(null);
                      toast.success("Link deleted");
                      router.refresh();
                    }}
                  />
                </div>
              </div>
            )}
          />
        )}
      </section>

      <Dialog open={Boolean(editing)} onOpenChange={(open) => !open && setEditing(null)}>
        <DialogContent>
          <DialogTitle>{editing?.id ? "Edit link" : "Add link"}</DialogTitle>
          <DialogDescription className="sr-only">Social link details</DialogDescription>
          {editing ? (
            <SocialLinkForm initialValues={editing} onSaved={refreshAndClose} />
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
