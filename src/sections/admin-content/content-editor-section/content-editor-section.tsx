import { SectionHeading } from "@/components/shared/content/section-heading";
import {
  SiteContentForm,
  type EditableContentEntry,
} from "@/sections/admin-content/content-editor-section/parts/site-content-form";

export function ContentEditorSection({
  entries,
}: {
  entries: readonly EditableContentEntry[];
}) {
  return (
    <div className="flex flex-col gap-6">
      <SectionHeading
        title="Site content"
        intro="Leaving a field empty falls back to the default text."
        as="h1"
      />
      <SiteContentForm entries={entries} />
    </div>
  );
}
