import { BackLink } from "@/components/back-link";
import { ErrorState } from "@/components/error-state";

export default function ProjectNotFound() {
  return (
    <div className="py-8">
      <div className="mb-8">
        <BackLink href="/projects" label="All projects" />
      </div>
      <ErrorState variant="not-found" actionHref="/" />
    </div>
  );
}
