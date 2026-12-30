import { SectionHeading } from "@/components/shared/content/section-heading";

export type PrivacyItem = {
  heading: string;
  body: string;
};

type PrivacySectionProps = {
  heading: string;
  items: readonly PrivacyItem[];
  contactEmail: string;
};

export function PrivacySection({
  heading,
  items,
  contactEmail,
}: PrivacySectionProps) {
  return (
    <section
      aria-labelledby="privacy-heading"
      className="bg-background pt-12 pb-20 sm:pt-20 sm:pb-24"
    >
      <div className="mx-auto flex max-w-[768px] flex-col gap-8 px-4 sm:px-6 lg:px-8">
        <SectionHeading headingId="privacy-heading" title={heading} as="h1" />

        <div className="flex max-w-[68ch] flex-col gap-8">
          {items.map((item) => (
            <div key={item.heading} className="flex flex-col gap-2">
              <h2 className="font-display text-[20px] leading-[1.2] font-semibold text-text-primary">
                {item.heading}
              </h2>
              <p className="text-base text-text-secondary sm:text-[17px]">
                {item.body}
              </p>
            </div>
          ))}

          <p className="border-t border-border pt-6 text-base text-text-secondary">
            {"Questions? Email "}
            <a
              href={`mailto:${contactEmail}`}
              className="text-text-primary underline underline-offset-4 hover:text-text-secondary"
            >
              {contactEmail}
            </a>
            {"."}
          </p>
        </div>
      </div>
    </section>
  );
}
