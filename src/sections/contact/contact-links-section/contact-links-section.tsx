import { SectionHeading } from "@/components/shared/content/section-heading";
import { ContactRow } from "@/sections/contact/contact-links-section/parts/contact-row";
import { cn } from "@/lib/utils";
import type { PublicSocialLink } from "@/types/portfolio.types";

type ContactLinksSectionProps = {
  heading: string;
  intro: string;
  email: string;
  links: readonly PublicSocialLink[];
  as?: "h1" | "h2";
  standalone?: boolean;
};

const PLATFORM_DESCRIPTIONS: Record<string, string> = {
  GITHUB: "Code and repositories",
  LINKEDIN: "Work history and messages",
  X: "Short updates",
  OTHER: "External link",
};

export function ContactLinksSection({
  heading,
  intro,
  email,
  links,
  as = "h2",
  standalone = false,
}: ContactLinksSectionProps) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className={cn(
        "bg-background",
        standalone ? "py-6 sm:py-8" : "border-t border-border py-16 sm:py-24",
      )}
    >
      <div className="mx-auto flex max-w-[768px] flex-col gap-8 px-4 sm:px-6 lg:px-8">
        <SectionHeading headingId="contact-heading" title={heading} intro={intro} as={as} />

        <div className="flex flex-col border-t border-border">
          <ContactRow
            icon="EMAIL"
            label="Email"
            detail={email}
            href={`mailto:${email}`}
            copyEmail={email}
          />
          {links.map((link) => (
            <ContactRow
              key={link.id}
              icon={link.platform}
              label={link.label}
              detail={PLATFORM_DESCRIPTIONS[link.platform] ?? "External link"}
              href={link.url}
              external
            />
          ))}
        </div>
      </div>
    </section>
  );
}
