import { SITE_DEFAULTS, type SiteContentKey } from "@/config/site-defaults";

export type ResolvedSiteContent = Record<SiteContentKey, string> & Record<string, string>;

export function mergeSiteContentWithDefaults(
  rows: ReadonlyArray<{ key: string; value: string }>,
): ResolvedSiteContent {
  const resolved: Record<string, string> = { ...SITE_DEFAULTS };
  for (const row of rows) {
    const trimmed = row.value.trim();
    if (trimmed.length > 0) {
      resolved[row.key] = trimmed;
    }
  }
  return resolved as ResolvedSiteContent;
}
