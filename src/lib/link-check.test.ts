import { describe, expect, it, vi } from "vitest";
import { LinkProofStatus } from "@prisma/client";

vi.mock("server-only", () => ({}));

import { checkLiveUrl } from "./link-check";

describe("checkLiveUrl", () => {
  it("returns LIVE on first 200 response without retrying", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 200 }));

    const result = await checkLiveUrl("https://example.com", {
      fetchFn: fetchMock,
      retryDelayMs: 0,
    });

    expect(result.status).toBe(LinkProofStatus.LIVE);
    expect(result.httpStatus).toBe(200);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("retries once on cold-start 503 and succeeds when second attempt returns 200", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(new Response(null, { status: 503 }))
      .mockResolvedValueOnce(new Response(null, { status: 200 }));

    const result = await checkLiveUrl("https://cold-start.example.com", {
      fetchFn: fetchMock,
      retryDelayMs: 0,
    });

    expect(result.status).toBe(LinkProofStatus.LIVE);
    expect(result.httpStatus).toBe(200);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("falls back to GET when HEAD returns 405", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(new Response(null, { status: 405 }))
      .mockResolvedValueOnce(new Response(null, { status: 200 }));

    const result = await checkLiveUrl("https://get-only.example.com", {
      fetchFn: fetchMock,
      retryDelayMs: 0,
    });

    expect(result.status).toBe(LinkProofStatus.LIVE);
    expect(fetchMock).toHaveBeenNthCalledWith(
      2,
      "https://get-only.example.com",
      expect.objectContaining({ method: "GET" }),
    );
  });

  it("returns OFFLINE after retry fails with network error", async () => {
    const fetchMock = vi.fn().mockRejectedValue(new Error("ECONNREFUSED"));

    const result = await checkLiveUrl("https://down.example.com", {
      fetchFn: fetchMock,
      retryDelayMs: 0,
    });

    expect(result.status).toBe(LinkProofStatus.OFFLINE);
    expect(result.httpStatus).toBeNull();
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});
