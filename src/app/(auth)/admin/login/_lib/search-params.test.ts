import { describe, expect, it } from "vitest";
import { parseLoginSearchParams } from "./search-params";

describe("parseLoginSearchParams", () => {
  it("recognizes from=admin", () => {
    expect(parseLoginSearchParams({ from: "admin" })).toEqual({
      fromAdmin: true,
    });
  });

  it("ignores any other value", () => {
    expect(parseLoginSearchParams({ from: "other" })).toEqual({
      fromAdmin: false,
    });
    expect(parseLoginSearchParams({})).toEqual({ fromAdmin: false });
  });
});
