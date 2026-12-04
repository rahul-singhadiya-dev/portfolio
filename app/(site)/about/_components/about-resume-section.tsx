import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";

export function AboutResumeSection({
  resumeUrl,
  fileName,
}: {
  resumeUrl: string | null;
  fileName: string | null;
}) {
  if (!resumeUrl) return null;

  return (
    <section aria-labelledby="about-resume-heading" className="mt-16">
      <Reveal>
        <div className="flex flex-col items-start justify-between gap-5 rounded-[var(--radius-card)] bg-surface p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 id="about-resume-heading" className="t-h3 text-text-primary">
              Resume
            </h2>
            <p className="t-body-sm mt-1.5 text-text-secondary">
              {fileName
                ? `Latest PDF: ${fileName}`
                : "Download a PDF copy of my resume."}
            </p>
          </div>

          <Button asChild variant="primary" size="md" className="w-full sm:w-auto">
            <a href="/resume">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M12 4V15M12 15L7.5 10.5M12 15L16.5 10.5M5 19.5H19"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Download resume</span>
            </a>
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
