import "server-only";
import { headers } from "next/headers";
import { UserRole } from "@prisma/client";
import { auth } from "@/auth";

export class AuthError extends Error {
  readonly code: "UNAUTHENTICATED" | "FORBIDDEN";

  constructor(code: "UNAUTHENTICATED" | "FORBIDDEN", message: string) {
    super(message);
    this.code = code;
  }
}

export function isAllowlistedOwner(input: {
  email?: string | null;
  githubAccountId?: string | null;
}): boolean {
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const adminGithubId = process.env.ADMIN_GITHUB_ID?.trim();

  if (adminEmail && input.email?.trim().toLowerCase() === adminEmail) {
    return true;
  }

  if (adminGithubId && input.githubAccountId?.trim() === adminGithubId) {
    return true;
  }

  return false;
}

export type AdminSessionResult =
  | {
      status: "authenticated";
      user: {
        id: string;
        email: string;
        name: string;
        role: "ADMIN";
      };
    }
  | { status: "unauthenticated" }
  | {
      status: "forbidden";
      user: {
        id: string;
        email: string;
        name: string;
      };
    };

export async function getAdminSessionResult(): Promise<AdminSessionResult> {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    return { status: "unauthenticated" };
  }

  const userRole = (session.user as { role?: string | null }).role;
  if (userRole !== UserRole.ADMIN) {
    return {
      status: "forbidden",
      user: {
        id: session.user.id,
        email: session.user.email,
        name: session.user.name,
      },
    };
  }

  return {
    status: "authenticated",
    user: {
      id: session.user.id,
      email: session.user.email,
      name: session.user.name,
      role: UserRole.ADMIN,
    },
  };
}

export async function requireAdminSession() {
  const result = await getAdminSessionResult();

  if (result.status === "unauthenticated") {
    throw new AuthError("UNAUTHENTICATED", "Sign in required.");
  }

  if (result.status === "forbidden") {
    throw new AuthError("FORBIDDEN", "Admin access required.");
  }

  return result.user;
}
