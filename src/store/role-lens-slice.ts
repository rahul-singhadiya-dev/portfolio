import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export const ALL_ROLES_SLUG = "all";

export type RoleLensState = {
  selectedSlug: string;
};

const initialState: RoleLensState = {
  selectedSlug: ALL_ROLES_SLUG,
};

export const roleLensSlice = createSlice({
  name: "roleLens",
  initialState,
  reducers: {
    roleSelected(state, action: PayloadAction<string>) {
      state.selectedSlug = action.payload || ALL_ROLES_SLUG;
    },
    roleReset(state) {
      state.selectedSlug = ALL_ROLES_SLUG;
    },
  },
});

export const { roleSelected, roleReset } = roleLensSlice.actions;
export const selectActiveRoleSlug = (state: { roleLens: RoleLensState }): string =>
  state.roleLens.selectedSlug;
