import { SectionHeading } from "@/components/shared/content/section-heading";
import { ResumeButton } from "@/components/shared/social/resume-button";

type AboutIntroSectionProps = {
  heading: string;
  bio: string;
  hasResume: boolean;
};

export function AboutIntroSection({
  heading,
  bio,
  hasResume,
}: AboutIntroSectionProps) {
  return (
    <section
      aria-labelledby="about-heading"
      className="bg-background pt-12 pb-16 sm:pt-20 sm:pb-20"
    >
      <div className="mx-auto flex max-w-[768px] flex-col gap-6 px-4 sm:px-6 lg:px-8">
        <SectionHeading headingId="about-heading" title={heading} as="h1" />
        <p className="max-w-[60ch] text-[18px] leading-[1.55] text-text-secondary sm:text-[20px]">
          {bio}
        </p>
        <div className="pt-1">
          <ResumeButton available={hasResume} />
        </div>
      </div>
    </section>
  );
}
