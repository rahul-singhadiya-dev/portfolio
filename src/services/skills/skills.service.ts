import "server-only";
import { prisma } from "@/lib/db/client";
import { mapDbError } from "@/lib/db/errors";
import type { SkillInput, UpdateSkillInput } from "@/lib/schemas/skills/skill";

export async function createSkill(input: SkillInput) {
  return prisma.skill
    .create({
      data: {
        name: input.name,
        iconKey: input.iconKey ?? null,
        sortOrder: input.sortOrder ?? 0,
        isVisible: input.isVisible ?? true,
        developerRoles: {
          connect: input.developerRoleIds.map((id) => ({ id })),
        },
      },
      select: { id: true },
    })
    .catch(mapDbError);
}

export async function updateSkill(input: UpdateSkillInput) {
  return prisma.skill
    .update({
      where: { id: input.id },
      data: {
        name: input.name,
        iconKey: input.iconKey ?? null,
        sortOrder: input.sortOrder ?? 0,
        isVisible: input.isVisible ?? true,
        developerRoles: {
          set: input.developerRoleIds.map((id) => ({ id })),
        },
      },
      select: { id: true },
    })
    .catch(mapDbError);
}

export async function deleteSkill(id: string) {
  await prisma.skill.delete({ where: { id } }).catch(mapDbError);
  return { id };
}
