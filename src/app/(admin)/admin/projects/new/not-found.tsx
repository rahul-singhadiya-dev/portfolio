import { StatusMessage } from "@/components/feedback/status-message";

export default function NewProjectNotFound() {
  return (
    <StatusMessage
      title="This page isn't here."
      description="Return to the projects list."
      actionLabel="Back to projects"
      actionHref="/admin/projects"
    />
  );
}
