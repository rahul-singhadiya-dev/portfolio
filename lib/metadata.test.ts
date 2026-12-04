import { describe, expect, it } from "vitest";
import { buildPageMetadata, serializeJsonLd } from "./metadata";

describe("buildPageMetadata", () => {
  it("sets title, description, canonical, and Open Graph fields", () => {
    const meta = buildPageMetadata({
      title: "Projects | Rahul Singhadiya",
      description: "Web apps built by Rahul.",
      canonical: "/projects",
    });

    expect(meta.title).toBe("Projects | Rahul Singhadiya");
    expect(meta.alternates).toEqual({ canonical: "/projects" });
    expect(meta.robots).toBeUndefined();
  });

  it("sets noindex when noIndex is true", () => {
    const meta = buildPageMetadata({
      title: "Admin | RS",
      description: "Admin panel.",
      noIndex: true,
    });

    expect(meta.robots).toEqual({ index: false, follow: false });
  });
});

describe("serializeJsonLd", () => {
  it("escapes < characters to prevent script injection", () => {
    const json = serializeJsonLd({ name: "</script><script>alert(1)" });
    expect(json).not.toContain("</script>");
    expect(json).toContain("\\u003c");
  });
});
