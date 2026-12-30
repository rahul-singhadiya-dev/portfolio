"use server";

import { unstable_rethrow } from "next/navigation";
import { signOut } from "@/auth";
import { requireAdminApi } from "@/lib/auth/require-admin";

export async function signOutUserAction(): Promise<void> {
  await requireAdminApi();
  try {
    await signOut({ redirectTo: "/" });
  } catch (err: unknown) {
    unstable_rethrow(err);
    throw err;
  }
}
