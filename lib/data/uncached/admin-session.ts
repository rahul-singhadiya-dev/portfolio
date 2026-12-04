import "server-only";
import { getAdminSessionResult } from "@/lib/auth-helpers";

export async function getAdminSession() {
  return getAdminSessionResult();
}
