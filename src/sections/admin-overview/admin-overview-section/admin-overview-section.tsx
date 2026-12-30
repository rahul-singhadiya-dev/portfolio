import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/content/section-heading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { MissingContentItem } from "@/lib/data/uncached/overview/missing-content";
import { MissingContentList } from "@/sections/admin-overview/admin-overview-section/parts/missing-content-list";

const EDITOR_LINKS = [
  { href: "/admin/projects", label: "Projects", detail: "Create, edit, reorder, and publish projects." },
  { href: "/admin/skills", label: "Skills and roles", detail: "Manage developer roles and linked skills." },
  { href: "/admin/profile", label: "Profile and hero", detail: "Update name, photo, phrases, and availability." },
  { href: "/admin/about", label: "About", detail: "Edit education, timeline, and certificates." },
  { href: "/admin/links", label: "Links and resume", detail: "Manage social links and resume PDF." },
  { href: "/admin/content", label: "Site content", detail: "Edit headings, copy, and SEO defaults." },
] as const;

export function AdminOverviewSection({
  missingItems,
}: {
  missingItems: readonly MissingContentItem[];
}) {
  return (
    <div className="flex flex-col gap-8">
      <SectionHeading
        title="Overview"
        as="h1"
        action={
          <Button asChild variant="outline" size="sm">
            <Link href="/">View site</Link>
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <section aria-labelledby="missing-content-heading" className="flex flex-col gap-4">
          <h2
            id="missing-content-heading"
            className="font-display text-[20px] font-semibold text-text-primary"
          >
            Missing content
          </h2>
          <MissingContentList items={missingItems} />
        </section>

        <section aria-labelledby="editors-heading" className="flex flex-col gap-4">
          <h2
            id="editors-heading"
            className="font-display text-[20px] font-semibold text-text-primary"
          >
            Editors
          </h2>
          <div className="flex flex-col gap-3">
            {EDITOR_LINKS.map((editor) => (
              <Link key={editor.href} href={editor.href} className="group block">
                <Card variant="tinted" className="gap-1 p-5 transition-colors group-hover:bg-surface/80">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-base font-semibold text-text-primary">
                      {editor.label}
                    </span>
                    <ArrowRight className="size-4 text-text-secondary" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <p className="text-[13px] text-text-secondary">{editor.detail}</p>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
