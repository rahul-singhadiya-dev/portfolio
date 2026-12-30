import "server-only";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { AppError } from "@/lib/api/response";

export type AdminSession = {
  user: {
    id: string;
    email: string;
    role: "ADMIN";
  };
};

export async function requireAdminApi(): Promise<AdminSession> {
  const session = await auth();
  if (!session?.user?.id) {
    throw new AppError(401, "UNAUTHENTICATED", "Sign in required.");
  }
  if (session.user.role !== "ADMIN") {
    throw new AppError(403, "FORBIDDEN", "You do not have permission.");
  }
  return session as AdminSession;
}

export async function requireAdminPage(returnPath = "/admin"): Promise<AdminSession> {
  const session = await auth();
  if (!session?.user?.id) {
    const safePath = returnPath.startsWith("/") && !returnPath.startsWith("//")
      ? returnPath
      : "/admin";
    redirect(`/sign-in?callbackUrl=${encodeURIComponent(safePath)}`);
  }
  if (session.user.role !== "ADMIN") {
    redirect("/access-denied");
  }
  return session as AdminSession;
}
