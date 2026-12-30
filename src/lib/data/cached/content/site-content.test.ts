import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { SITE_DEFAULTS } from "@/config/site-defaults";
import { mergeSiteContentWithDefaults } from "@/utils/content/site-content";

describe("Site content defaults", () => {
  it("keeps default text when stored value is empty or whitespace", () => {
    const merged = mergeSiteContentWithDefaults([
      { key: "footer.note", value: "   " },
      { key: "home.skillsHeading", value: "Core skills" },
    ]);

    assert.equal(merged["footer.note"], SITE_DEFAULTS["footer.note"]);
    assert.equal(merged["home.skillsHeading"], "Core skills");
  });
});
