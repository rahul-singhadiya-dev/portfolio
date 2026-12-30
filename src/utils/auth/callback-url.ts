export function normalizeCallbackUrl(rawUrl: string | undefined): string {
  if (!rawUrl || !rawUrl.startsWith("/") || rawUrl.startsWith("//")) {
    return "/admin";
  }
  if (rawUrl.includes("\\") || rawUrl.startsWith("/sign-in")) {
    return "/admin";
  }
  return rawUrl;
}
