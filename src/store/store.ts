import { configureStore, type UnknownAction } from "@reduxjs/toolkit";
import { roleLensSlice, type RoleLensState } from "@/store/role-lens-slice";

export type RootState = {
  roleLens: RoleLensState;
};

// Direct root reducer skips combineReducers' Math.random() probe during Next.js 16 prerender.
function rootReducer(
  state: RootState | undefined,
  action: UnknownAction,
): RootState {
  return {
    roleLens: roleLensSlice.reducer(state?.roleLens, action),
  };
}

export function makeStore() {
  return configureStore({
    reducer: rootReducer,
  });
}

export type AppStore = ReturnType<typeof makeStore>;
export type AppDispatch = AppStore["dispatch"];
