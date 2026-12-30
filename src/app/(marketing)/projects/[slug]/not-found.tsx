import { StatusMessage } from "@/components/feedback/status-message";

export default function CaseStudyNotFound() {
  return (
    <StatusMessage
      title="This page isn't here."
      description="It may have moved or been unpublished."
      actionLabel="See projects"
      actionHref="/projects"
    />
  );
}
