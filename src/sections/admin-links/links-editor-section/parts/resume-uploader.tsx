"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { updateResumeAction } from "@/actions/links/update-resume.action";
import { ImageUploader } from "@/components/shared/admin/image-uploader";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function ResumeUploader({
  currentFileName,
}: {
  currentFileName: string | null;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <Card variant="tinted" className="gap-4 p-5 sm:p-6">
      <div className="flex flex-col gap-1">
        <h2 className="font-display text-[20px] font-semibold text-text-primary">
          Resume PDF
        </h2>
        <p className="text-[13px] text-text-secondary">
          {currentFileName
            ? `Current file: ${currentFileName}`
            : "No resume uploaded yet."}
        </p>
      </div>

      <ImageUploader
        id="resume-pdf-upload"
        label={pending ? "Saving resume..." : "Upload new PDF (max 10 MB)"}
        purpose="resume"
        accept="application/pdf"
        maxSizeBytes={10 * 1024 * 1024}
        onUploaded={(asset) => {
          startTransition(async () => {
            const res = await updateResumeAction({
              url: asset.url,
              publicId: asset.publicId,
              fileName: asset.fileName.toLowerCase().endsWith(".pdf")
                ? asset.fileName
                : `${asset.fileName}.pdf`,
            });
            if (!res.ok) {
              toast.error(res.error.message);
              return;
            }
            toast.success("Resume updated");
            router.refresh();
          });
        }}
      />

      {currentFileName ? (
        <Button asChild variant="outline" size="sm" className="w-fit">
          <a href="/api/resume" target="_blank" rel="noopener noreferrer">
            Test download
          </a>
        </Button>
      ) : null}
    </Card>
  );
}
