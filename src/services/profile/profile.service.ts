import "server-only";
import { prisma } from "@/lib/db/client";
import { mapDbError } from "@/lib/db/errors";
import type { UpdateProfileInput } from "@/lib/schemas/profile/profile";
import { deleteCloudinaryAsset } from "@/lib/uploads/cloudinary";

export async function updateProfile(input: UpdateProfileInput) {
  const existing = await prisma.profile.findFirst({
    orderBy: { updatedAt: "desc" },
    select: { id: true, photoPublicId: true },
  });

  const data = {
    fullName: input.fullName,
    photoUrl: input.photoUrl ?? null,
    photoPublicId: input.photoPublicId ?? null,
    location: input.location,
    email: input.email,
    pronouns: input.pronouns ?? null,
    description: input.description,
    cyclingPhrases: input.cyclingPhrases,
    availability: input.availability,
    availabilityLabel: input.availabilityLabel,
  };

  const saved = existing
    ? await prisma.profile
        .update({
          where: { id: existing.id },
          data,
          select: { id: true },
        })
        .catch(mapDbError)
    : await prisma.profile
        .create({
          data,
          select: { id: true },
        })
        .catch(mapDbError);

  if (existing?.photoPublicId && existing.photoPublicId !== input.photoPublicId) {
    await deleteCloudinaryAsset(existing.photoPublicId, "image");
  }

  return saved;
}
