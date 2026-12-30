import { SectionHeading } from "@/components/shared/content/section-heading";
import { RoleFocusCard } from "@/sections/about/role-focus-section/parts/role-focus-card";
import type { PublicDeveloperRole } from "@/types/portfolio.types";

type RoleFocusSectionProps = {
  heading: string;
  intro: string;
  roles: readonly PublicDeveloperRole[];
};

export function RoleFocusSection({
  heading,
  intro,
  roles,
}: RoleFocusSectionProps) {
  if (roles.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="role-focus-heading"
      className="bg-background py-14 sm:py-20"
    >
      <div className="mx-auto flex max-w-[768px] flex-col gap-6 px-4 sm:px-6 lg:px-8">
        <SectionHeading headingId="role-focus-heading" title={heading} intro={intro} />
        <div className="flex flex-col border-b border-border">
          {roles.map((role) => (
            <RoleFocusCard key={role.id} role={role} />
          ))}
        </div>
      </div>
    </section>
  );
}
