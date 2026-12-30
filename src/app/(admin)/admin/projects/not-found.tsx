import { StatusMessage } from "@/components/feedback/status-message";

export default function AdminProjectsNotFound() {
  return (
    <StatusMessage
      title="Project not found."
      description="Return to the projects list."
      actionLabel="Back to projects"
      actionHref="/admin/projects"
    />
  );
}
