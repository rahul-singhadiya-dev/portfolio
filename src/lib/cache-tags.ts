import "server-only";
import { revalidateTag } from "next/cache";

export const CACHE_TAGS = {
  profile: "profile",
  about: "about",
  projects: "projects",
  skills: "skills",
  links: "links",
} as const;

export function projectSlugTag(slug: string): string {
  return `project:${slug}`;
}

export function revalidateContentTags(tags: string[]): {
  ok: boolean;
  failedTags: string[];
} {
  const failedTags: string[] = [];

  for (const tag of new Set(tags)) {
    try {
      revalidateTag(tag, { expire: 0 });
    } catch (err) {
      console.error({ action: "revalidateContentTags", tag, err });
      failedTags.push(tag);
    }
  }

  return {
    ok: failedTags.length === 0,
    failedTags,
  };
}
