import { describe, expect, it } from "vitest";
import { z } from "zod";
import { apiError, jsonOk, parseBody, parseQuery } from "./api";

describe("apiError", () => {
  it("returns the canonical error shape with matching status", async () => {
    const res = apiError("FORBIDDEN", "Admin access required.");
    expect(res.status).toBe(403);
    expect(await res.json()).toEqual({
      error: { code: "FORBIDDEN", message: "Admin access required." },
    });
  });

  it("returns 500 INTERNAL without leaking stack traces", async () => {
    const res = apiError("INTERNAL", "Something went wrong.");
    expect(res.status).toBe(500);
    const body = await res.json();
    expect(body).toEqual({
      error: { code: "INTERNAL", message: "Something went wrong." },
    });
  });
});

describe("parseBody", () => {
  const schema = z.object({ name: z.string().min(1) });

  it("parses valid JSON matching the schema", async () => {
    const req = new Request("http://localhost/api/test", {
      method: "POST",
      body: JSON.stringify({ name: "RS" }),
    });
    const result = await parseBody(req, schema);
    expect("data" in result && result.data).toEqual({ name: "RS" });
  });

  it("returns 400 VALIDATION on malformed JSON", async () => {
    const req = new Request("http://localhost/api/test", {
      method: "POST",
      body: "{bad-json",
    });
    const result = await parseBody(req, schema);
    expect("response" in result && result.response.status).toBe(400);
  });

  it("returns 400 VALIDATION on schema mismatch", async () => {
    const req = new Request("http://localhost/api/test", {
      method: "POST",
      body: JSON.stringify({ name: "" }),
    });
    const result = await parseBody(req, schema);
    expect("response" in result && result.response.status).toBe(400);
  });
});

describe("parseQuery", () => {
  const schema = z.object({ from: z.string().optional() });

  it("parses query parameters", () => {
    const result = parseQuery("http://localhost/api/test?from=admin", schema);
    expect("data" in result && result.data).toEqual({ from: "admin" });
  });
});

describe("jsonOk", () => {
  it("returns JSON payload with status", async () => {
    const res = jsonOk({ ok: true }, 201);
    expect(res.status).toBe(201);
    expect(await res.json()).toEqual({ ok: true });
  });
});
