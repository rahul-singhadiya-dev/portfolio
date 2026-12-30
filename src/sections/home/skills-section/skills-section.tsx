"use client";

import { EmptyState } from "@/components/feedback/empty-state";
import { SectionHeading } from "@/components/shared/content/section-heading";
import { SkillGroup } from "@/sections/home/skills-section/parts/skill-group";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  ALL_ROLES_SLUG,
  roleReset,
  selectActiveRoleSlug,
} from "@/store/role-lens-slice";
import type { PublicDeveloperRole, PublicSkill } from "@/types/portfolio.types";

type SkillsSectionProps = {
  heading: string;
  intro: string;
  roles: readonly PublicDeveloperRole[];
  skills: readonly PublicSkill[];
};

export function SkillsSection({
  heading,
  intro,
  roles,
  skills,
}: SkillsSectionProps) {
  const dispatch = useAppDispatch();
  const activeRoleSlug = useAppSelector(selectActiveRoleSlug);

  const visibleRoles =
    activeRoleSlug === ALL_ROLES_SLUG
      ? roles
      : roles.filter((role) => role.slug === activeRoleSlug);

  const groups = visibleRoles
    .map((role) => ({
      role,
      skillNames: skills
        .filter((skill) => skill.developerRoles.some((r) => r.slug === role.slug))
        .map((skill) => skill.name),
    }))
    .filter((group) => group.skillNames.length > 0);

  return (
    <section aria-labelledby="skills-heading" className="bg-surface py-16 sm:py-24">
      <div className="mx-auto flex max-w-[768px] flex-col gap-8 px-4 sm:px-6 lg:px-8">
        <SectionHeading headingId="skills-heading" title={heading} intro={intro} />

        <p className="sr-only" aria-live="polite">
          {`${groups.length} ${groups.length === 1 ? "role skill group" : "role skill groups"} shown`}
        </p>

        {groups.length > 0 ? (
          <div className="flex flex-col border-b border-border">
            {groups.map((group) => (
              <SkillGroup
                key={group.role.id}
                roleName={group.role.name}
                skillNames={group.skillNames}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            message="No skills listed for this role yet."
            actionLabel="Show all skills"
            onAction={() => dispatch(roleReset())}
          />
        )}
      </div>
    </section>
  );
}
