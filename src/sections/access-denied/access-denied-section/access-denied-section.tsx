import { StatusMessage } from "@/components/feedback/status-message";

export function AccessDeniedSection() {
  return (
    <StatusMessage
      title="This area is private."
      description="That account can't manage this site."
      actionLabel="Go home"
      actionHref="/"
    />
  );
}
