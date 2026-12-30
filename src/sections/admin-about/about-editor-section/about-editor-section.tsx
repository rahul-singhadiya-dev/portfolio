"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { deleteCertificateAction } from "@/actions/about/delete-certificate.action";
import { deleteEducationAction } from "@/actions/about/delete-education.action";
import { deleteTimelineEntryAction } from "@/actions/about/delete-timeline-entry.action";
import { reorderAboutEntriesAction } from "@/actions/about/reorder-about-entries.action";
import { EmptyState } from "@/components/feedback/empty-state";
import { ConfirmDeleteDialog } from "@/components/shared/admin/confirm-delete-dialog";
import { SortableList } from "@/components/shared/admin/sortable-list";
import { SectionHeading } from "@/components/shared/content/section-heading";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  CertificateForm,
  type CertificateFormValues,
} from "@/sections/admin-about/about-editor-section/parts/certificate-form";
import {
  EducationForm,
  type EducationFormValues,
} from "@/sections/admin-about/about-editor-section/parts/education-form";
import {
  TimelineEntryForm,
  type TimelineFormValues,
} from "@/sections/admin-about/about-editor-section/parts/timeline-entry-form";

type AboutDataProps = {
  education: readonly {
    id: string;
    institution: string;
    qualification: string;
    startYear: number;
    endYear: number | null;
    description: string | null;
  }[];
  timelineEntries: readonly {
    id: string;
    title: string;
    description: string;
    happenedOn: string;
    linkUrl: string | null;
    projectId: string | null;
  }[];
  certificates: readonly {
    id: string;
    title: string;
    issuer: string;
    issuedOn: string;
    credentialUrl: string | null;
    imageUrl: string | null;
    imagePublicId: string | null;
  }[];
  projects: readonly { id: string; title: string }[];
};

export function AboutEditorSection({
  education,
  timelineEntries,
  certificates,
  projects,
}: AboutDataProps) {
  const router = useRouter();
  const [eduModal, setEduModal] = useState<EducationFormValues | null>(null);
  const [tlModal, setTlModal] = useState<TimelineFormValues | null>(null);
  const [certModal, setCertModal] = useState<CertificateFormValues | null>(null);
  const [pending, startTransition] = useTransition();

  function refreshAll() {
    setEduModal(null);
    setTlModal(null);
    setCertModal(null);
    router.refresh();
  }

  function handleReorder(list: "education" | "timeline" | "certificates", ids: string[]) {
    startTransition(async () => {
      const res = await reorderAboutEntriesAction({ list, orderedIds: ids });
      if (!res.ok) {
        toast.error(res.error.message);
        return;
      }
      toast.success("Order saved");
      router.refresh();
    });
  }

  return (
    <div className="flex flex-col gap-6">
      <SectionHeading title="About" as="h1" />

      <Tabs defaultValue="education">
        <TabsList>
          <TabsTrigger value="education">Education</TabsTrigger>
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
          <TabsTrigger value="certificates">Certificates</TabsTrigger>
        </TabsList>

        <TabsContent value="education" className="flex flex-col gap-4">
          <div className="flex justify-end">
            <Button
              type="button"
              variant="primary"
              size="md"
              onClick={() =>
                setEduModal({
                  institution: "",
                  qualification: "",
                  startYear: "2023",
                  endYear: "",
                  description: "",
                })
              }
            >
              Add education
            </Button>
          </div>
          {education.length === 0 ? (
            <EmptyState message="No education entries yet." />
          ) : (
            <SortableList
              items={education}
              disabled={pending}
              onReorder={(next) =>
                handleReorder("education", next.map((item) => item.id))
              }
              renderItem={(item, controls) => (
                <div className="flex flex-col gap-3 border-b border-border py-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-display text-base font-semibold text-text-primary">
                      {item.qualification}
                    </p>
                    <p className="text-[13px] text-text-secondary">
                      {`${item.institution} · ${item.startYear}–${item.endYear ?? "present"}`}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {controls}
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        setEduModal({
                          id: item.id,
                          institution: item.institution,
                          qualification: item.qualification,
                          startYear: String(item.startYear),
                          endYear: item.endYear ? String(item.endYear) : "",
                          description: item.description ?? "",
                        })
                      }
                    >
                      Edit
                    </Button>
                    <ConfirmDeleteDialog
                      itemName={item.qualification}
                      onConfirm={async () => {
                        const res = await deleteEducationAction(item.id);
                        if (!res.ok) {
                          toast.error(res.error.message);
                          return;
                        }
                        toast.success("Education deleted");
                        router.refresh();
                      }}
                    />
                  </div>
                </div>
              )}
            />
          )}
        </TabsContent>

        <TabsContent value="timeline" className="flex flex-col gap-4">
          <div className="flex justify-end">
            <Button
              type="button"
              variant="primary"
              size="md"
              onClick={() =>
                setTlModal({
                  title: "",
                  description: "",
                  happenedOn: "2026-12-01",
                  linkUrl: "",
                  projectId: "",
                })
              }
            >
              Add milestone
            </Button>
          </div>
          {timelineEntries.length === 0 ? (
            <EmptyState message="No timeline milestones yet." />
          ) : (
            <SortableList
              items={timelineEntries}
              disabled={pending}
              onReorder={(next) =>
                handleReorder("timeline", next.map((item) => item.id))
              }
              renderItem={(item, controls) => (
                <div className="flex flex-col gap-3 border-b border-border py-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-display text-base font-semibold text-text-primary">
                      {item.title}
                    </p>
                    <p className="text-[13px] text-text-secondary">{item.happenedOn}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {controls}
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        setTlModal({
                          id: item.id,
                          title: item.title,
                          description: item.description,
                          happenedOn: item.happenedOn,
                          linkUrl: item.linkUrl ?? "",
                          projectId: item.projectId ?? "",
                        })
                      }
                    >
                      Edit
                    </Button>
                    <ConfirmDeleteDialog
                      itemName={item.title}
                      onConfirm={async () => {
                        const res = await deleteTimelineEntryAction(item.id);
                        if (!res.ok) {
                          toast.error(res.error.message);
                          return;
                        }
                        toast.success("Milestone deleted");
                        router.refresh();
                      }}
                    />
                  </div>
                </div>
              )}
            />
          )}
        </TabsContent>

        <TabsContent value="certificates" className="flex flex-col gap-4">
          <div className="flex justify-end">
            <Button
              type="button"
              variant="primary"
              size="md"
              onClick={() =>
                setCertModal({
                  title: "",
                  issuer: "",
                  issuedOn: "2026-12-01",
                  credentialUrl: "",
                  imageUrl: null,
                  imagePublicId: null,
                })
              }
            >
              Add certificate
            </Button>
          </div>
          {certificates.length === 0 ? (
            <EmptyState message="No certificates yet. The Certificates section stays hidden on About." />
          ) : (
            <SortableList
              items={certificates}
              disabled={pending}
              onReorder={(next) =>
                handleReorder("certificates", next.map((item) => item.id))
              }
              renderItem={(item, controls) => (
                <div className="flex flex-col gap-3 border-b border-border py-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-display text-base font-semibold text-text-primary">
                      {item.title}
                    </p>
                    <p className="text-[13px] text-text-secondary">
                      {`${item.issuer} · ${item.issuedOn}`}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {controls}
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        setCertModal({
                          id: item.id,
                          title: item.title,
                          issuer: item.issuer,
                          issuedOn: item.issuedOn,
                          credentialUrl: item.credentialUrl ?? "",
                          imageUrl: item.imageUrl,
                          imagePublicId: item.imagePublicId,
                        })
                      }
                    >
                      Edit
                    </Button>
                    <ConfirmDeleteDialog
                      itemName={item.title}
                      onConfirm={async () => {
                        const res = await deleteCertificateAction(item.id);
                        if (!res.ok) {
                          toast.error(res.error.message);
                          return;
                        }
                        toast.success("Certificate deleted");
                        router.refresh();
                      }}
                    />
                  </div>
                </div>
              )}
            />
          )}
        </TabsContent>
      </Tabs>

      <Dialog open={Boolean(eduModal)} onOpenChange={(open) => !open && setEduModal(null)}>
        <DialogContent>
          <DialogTitle>{eduModal?.id ? "Edit education" : "Add education"}</DialogTitle>
          <DialogDescription className="sr-only">Education details</DialogDescription>
          {eduModal ? <EducationForm initialValues={eduModal} onSaved={refreshAll} /> : null}
        </DialogContent>
      </Dialog>

      <Dialog open={Boolean(tlModal)} onOpenChange={(open) => !open && setTlModal(null)}>
        <DialogContent>
          <DialogTitle>{tlModal?.id ? "Edit milestone" : "Add milestone"}</DialogTitle>
          <DialogDescription className="sr-only">Timeline milestone details</DialogDescription>
          {tlModal ? (
            <TimelineEntryForm
              initialValues={tlModal}
              projects={projects}
              onSaved={refreshAll}
            />
          ) : null}
        </DialogContent>
      </Dialog>

      <Dialog open={Boolean(certModal)} onOpenChange={(open) => !open && setCertModal(null)}>
        <DialogContent>
          <DialogTitle>{certModal?.id ? "Edit certificate" : "Add certificate"}</DialogTitle>
          <DialogDescription className="sr-only">Certificate details</DialogDescription>
          {certModal ? (
            <CertificateForm initialValues={certModal} onSaved={refreshAll} />
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
