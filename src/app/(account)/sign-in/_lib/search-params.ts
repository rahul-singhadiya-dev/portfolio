import { normalizeCallbackUrl } from "@/utils/auth/callback-url";

export function parseSignInCallbackUrl(
  raw: Record<string, string | string[] | undefined>,
): string {
  const candidate = Array.isArray(raw.callbackUrl)
    ? raw.callbackUrl[0]
    : raw.callbackUrl;
  return normalizeCallbackUrl(candidate);
}
