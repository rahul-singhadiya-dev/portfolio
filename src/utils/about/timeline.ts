export type RawTimelineProject = {
  slug: string;
  title: string;
  isPublished: boolean;
} | null;

export type PublicTimelineProject = {
  slug: string;
  title: string;
} | null;

export function toPublicTimelineProject(
  project: RawTimelineProject,
): PublicTimelineProject {
  if (!project || !project.isPublished) {
    return null;
  }
  return {
    slug: project.slug,
    title: project.title,
  };
}
