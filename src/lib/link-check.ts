import "server-only";
import { LinkProofStatus } from "@prisma/client";

export interface LinkCheckResult {
  status: LinkProofStatus;
  httpStatus: number | null;
  checkedAt: Date;
}

const REQUEST_TIMEOUT_MS = 8000;
const RETRY_DELAY_MS = 1000;

async function probeOnce(
  url: string,
  fetchFn: typeof fetch,
): Promise<{ ok: boolean; status: number | null }> {
  try {
    let response = await fetchFn(url, {
      method: "HEAD",
      redirect: "follow",
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });

    if (response.status === 405) {
      response = await fetchFn(url, {
        method: "GET",
        redirect: "follow",
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });
    }

    return {
      ok: response.status >= 200 && response.status < 400,
      status: response.status,
    };
  } catch {
    return { ok: false, status: null };
  }
}

export async function checkLiveUrl(
  url: string,
  options?: {
    fetchFn?: typeof fetch;
    retryDelayMs?: number;
  },
): Promise<LinkCheckResult> {
  const fetchFn = options?.fetchFn ?? fetch;
  const retryDelayMs = options?.retryDelayMs ?? RETRY_DELAY_MS;

  const first = await probeOnce(url, fetchFn);
  if (first.ok) {
    return {
      status: LinkProofStatus.LIVE,
      httpStatus: first.status,
      checkedAt: new Date(),
    };
  }

  if (retryDelayMs > 0) {
    await new Promise((resolve) => setTimeout(resolve, retryDelayMs));
  }

  const second = await probeOnce(url, fetchFn);
  return {
    status: second.ok ? LinkProofStatus.LIVE : LinkProofStatus.OFFLINE,
    httpStatus: second.status,
    checkedAt: new Date(),
  };
}
