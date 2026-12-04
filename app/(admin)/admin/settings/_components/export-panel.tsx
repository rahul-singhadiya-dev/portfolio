"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";

export function ExportPanel({
  email,
  offline = false,
}: {
  email: string;
  offline?: boolean;
}) {
  const router = useRouter();
  const [exporting, setExporting] = React.useState(false);
  const [exportedOnce, setExportedOnce] = React.useState(false);
  const [statusNote, setStatusNote] = React.useState<string | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [signingOut, setSigningOut] = React.useState(false);

  async function handleExport() {
    setExporting(true);
    setError(null);
    setStatusNote(null);

    try {
      const res = await fetch("/api/admin/export", { method: "GET" });
      if (!res.ok) {
        setExporting(false);
        setError("Couldn't create the export. Try again.");
        return;
      }

      const data = (await res.json()) as {
        profile: unknown;
        about: unknown;
        timeline: unknown[];
        projects: unknown[];
        skills: unknown[];
        links: unknown[];
      };

      const isEmpty =
        !data.profile &&
        !data.about &&
        data.timeline.length === 0 &&
        data.projects.length === 0 &&
        data.skills.length === 0 &&
        data.links.length === 0;

      const blob = new Blob([JSON.stringify(data, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      const dateStamp = new Date().toISOString().slice(0, 10);
      anchor.href = url;
      anchor.download = `rs-content-${dateStamp}.json`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(url);

      setExporting(false);
      setExportedOnce(true);
      setStatusNote(
        isEmpty
          ? "Export ready. There was no content yet, so the file is empty."
          : "Last export: just now",
      );
      toast.success("Export ready.");
    } catch {
      setExporting(false);
      setError("Couldn't create the export. Try again.");
    }
  }

  async function handleSignOut() {
    setSigningOut(true);
    try {
      await fetch("/api/auth/sign-out", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: "{}",
      });
      toast.success("Signed out.");
      router.push("/admin/login");
      router.refresh();
    } catch {
      setSigningOut(false);
    }
  }

  return (
    <div className="flex max-w-[560px] flex-col gap-6">
      <Reveal mount>
        <section className="relative overflow-hidden rounded-[var(--radius-card)] bg-surface p-6">
          {exporting ? (
            <div
              aria-hidden="true"
              className="absolute left-0 right-0 top-0 h-[3px] overflow-hidden bg-background"
            >
              <div className="animate-progress-sweep h-full w-1/3 bg-primary" />
            </div>
          ) : null}

          <h2 className="t-h3 text-text-primary">Export your content</h2>
          <p className="t-body-sm mt-2 text-text-secondary">
            Download everything on the site as one JSON file: profile, about,
            projects, skills, and links. Images stay on Cloudinary and are listed
            by link.
          </p>

          <div className="mt-5 flex flex-col items-start gap-3">
            <Button
              type="button"
              variant="primary"
              size="md"
              disabled={exporting || offline}
              onClick={handleExport}
              className="w-full sm:w-auto"
            >
              {offline
                ? "Offline"
                : exporting
                  ? "Preparing..."
                  : exportedOnce
                    ? "Export JSON ✓"
                    : "Export JSON"}
            </Button>

            {statusNote ? (
              <p className="t-caption text-text-secondary">{statusNote}</p>
            ) : null}

            {error ? (
              <p role="alert" className="t-body-sm text-danger">
                {error}
              </p>
            ) : null}
          </div>
        </section>
      </Reveal>

      <Reveal delay={0.06} mount>
        <section className="rounded-[var(--radius-card)] bg-surface p-6">
          <h2 className="t-h3 text-text-primary">Session</h2>
          <p className="t-body-sm mt-2 text-text-secondary">
            Signed in as {email}.
          </p>
          <div className="mt-5">
            <Button
              type="button"
              variant="outline"
              size="md"
              disabled={signingOut}
              onClick={handleSignOut}
              className="w-full border-0 bg-background hover:bg-primary hover:text-on-primary sm:w-auto"
            >
              {signingOut ? "Signing out..." : "Sign out"}
            </Button>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
