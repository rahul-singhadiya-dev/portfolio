import "server-only";
import { prisma } from "@/lib/db/client";
import { mapDbError } from "@/lib/db/errors";
import type {
  DeveloperRoleInput,
  UpdateDeveloperRoleInput,
} from "@/lib/schemas/developer-roles/developer-role";

export async function createDeveloperRole(input: DeveloperRoleInput) {
  return prisma.developerRole
    .create({
      data: {
        name: input.name,
        slug: input.slug,
        summary: input.summary,
        sortOrder: input.sortOrder ?? 0,
        isVisible: input.isVisible ?? true,
      },
      select: { id: true, slug: true },
    })
    .catch(mapDbError);
}

export async function updateDeveloperRole(input: UpdateDeveloperRoleInput) {
  return prisma.developerRole
    .update({
      where: { id: input.id },
      data: {
        name: input.name,
        slug: input.slug,
        summary: input.summary,
        sortOrder: input.sortOrder ?? 0,
        isVisible: input.isVisible ?? true,
      },
      select: { id: true, slug: true },
    })
    .catch(mapDbError);
}

export async function deleteDeveloperRole(id: string) {
  // Deleting a role unlinks implicit many-to-many join rows; projects and skills remain intact.
  await prisma.developerRole.delete({ where: { id } }).catch(mapDbError);
  return { id };
}

export async function reorderDeveloperRoles(orderedIds: readonly string[]): Promise<void> {
  await prisma
    .$transaction(
      orderedIds.map((id, index) =>
        prisma.developerRole.update({
          where: { id },
          data: { sortOrder: index },
          select: { id: true },
        }),
      ),
    )
    .catch(mapDbError);
}
