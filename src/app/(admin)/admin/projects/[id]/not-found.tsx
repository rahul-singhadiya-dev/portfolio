import { StatusMessage } from "@/components/feedback/status-message";

export default function EditProjectNotFound() {
  return (
    <StatusMessage
      title="Project not found."
      description="It may have been deleted."
      actionLabel="Back to projects"
      actionHref="/admin/projects"
    />
  );
}
