import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { z } from "zod";
import { parseBody, parseQuery } from "@/lib/api/parse";
import { AppError, apiError, apiOk } from "@/lib/api/response";

describe("API helpers", () => {
  it("returns data and x-request-id on apiOk", async () => {
    const res = apiOk({ status: "ok" }, { requestId: "req-123", status: 201 });
    assert.equal(res.status, 201);
    assert.equal(res.headers.get("x-request-id"), "req-123");
    assert.deepEqual(await res.json(), { data: { status: "ok" } });
  });

  it("returns generic INTERNAL error without leaking raw message", async () => {
    const originalError = console.error;
    console.error = () => {};
    try {
      const res = apiError(new Error("secret postgres connection string"), "req-500", "GET /test");
      assert.equal(res.status, 500);
      assert.equal(res.headers.get("x-request-id"), "req-500");
      const body = await res.json();
      assert.deepEqual(body, {
        error: { code: "INTERNAL", message: "Something went wrong." },
      });
      assert.equal(JSON.stringify(body).includes("secret postgres"), false);
    } finally {
      console.error = originalError;
    }
  });

  it("includes details only for VALIDATION AppError", async () => {
    const validationRes = apiError(
      new AppError(400, "VALIDATION", "Invalid input.", { name: ["Required"] }),
      "req-400",
    );
    assert.equal(validationRes.status, 400);
    assert.deepEqual(await validationRes.json(), {
      error: {
        code: "VALIDATION",
        message: "Invalid input.",
        details: { name: ["Required"] },
      },
    });

    const forbiddenRes = apiError(
      new AppError(403, "FORBIDDEN", "Forbidden.", { role: ["hidden"] }),
      "req-403",
    );
    assert.equal(forbiddenRes.status, 403);
    assert.deepEqual(await forbiddenRes.json(), {
      error: {
        code: "FORBIDDEN",
        message: "Forbidden.",
      },
    });
  });

  it("parses valid JSON bodies and rejects malformed input with VALIDATION", async () => {
    const schema = z.object({ name: z.string().min(1) });
    const okReq = new Request("http://localhost/test", {
      method: "POST",
      body: JSON.stringify({ name: "Rahul" }),
    });
    assert.deepEqual(await parseBody(okReq, schema), { name: "Rahul" });

    const badReq = new Request("http://localhost/test", {
      method: "POST",
      body: "{bad-json",
    });
    await assert.rejects(() => parseBody(badReq, schema), (err: unknown) => {
      assert.equal(err instanceof AppError, true);
      if (err instanceof AppError) {
        assert.equal(err.code, "VALIDATION");
        assert.equal(err.status, 400);
      }
      return true;
    });

    const emptyReq = new Request("http://localhost/test", { method: "POST" });
    await assert.rejects(() => parseBody(emptyReq, schema), (err: unknown) => {
      assert.equal(err instanceof AppError, true);
      if (err instanceof AppError) {
        assert.equal(err.code, "VALIDATION");
        assert.equal(err.status, 400);
      }
      return true;
    });
  });

  it("parses query parameters with Zod", () => {
    const schema = z.object({ role: z.string().min(1) });
    const req = new Request("http://localhost/projects?role=backend-engineer");
    assert.deepEqual(parseQuery(req, schema), { role: "backend-engineer" });
  });
});
