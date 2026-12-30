import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  ALL_ROLES_SLUG,
  roleLensSlice,
  roleReset,
  roleSelected,
  selectActiveRoleSlug,
} from "@/store/role-lens-slice";
import { makeStore } from "@/store/store";

describe("roleLensSlice", () => {
  it("defaults to all roles", () => {
    const store = makeStore();
    assert.equal(selectActiveRoleSlug(store.getState()), ALL_ROLES_SLUG);
  });

  it("updates selectedSlug on roleSelected and falls back to all when empty", () => {
    const state = roleLensSlice.reducer(undefined, roleSelected("backend-engineer"));
    assert.equal(state.selectedSlug, "backend-engineer");

    const empty = roleLensSlice.reducer(state, roleSelected(""));
    assert.equal(empty.selectedSlug, ALL_ROLES_SLUG);
  });

  it("resets selectedSlug back to all on roleReset", () => {
    const selected = roleLensSlice.reducer(undefined, roleSelected("api-developer"));
    const reset = roleLensSlice.reducer(selected, roleReset());
    assert.equal(reset.selectedSlug, ALL_ROLES_SLUG);
  });
});
