import { StatusMessage } from "@/components/feedback/status-message";

export default function AdminOverviewNotFound() {
  return (
    <StatusMessage
      title="This page isn't here."
      description="Return to the admin overview."
      actionLabel="Go to overview"
      actionHref="/admin"
    />
  );
}
