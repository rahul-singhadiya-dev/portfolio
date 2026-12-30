"use server";

import { AuthError } from "next-auth";
import { headers } from "next/headers";
import { unstable_rethrow } from "next/navigation";
import { z } from "zod";
import { signIn } from "@/auth";
import { AppError } from "@/lib/api/response";
import { signInSchema } from "@/lib/schemas/auth/sign-in";
import { enforceSignInRateLimit } from "@/services/auth/auth.service";
import type { ActionResult } from "@/types/action.types";
import { normalizeCallbackUrl } from "@/utils/auth/callback-url";
import { extractClientIp } from "@/utils/security/rate-limit";

export async function signInWithPasswordAction(
  _prevState: ActionResult<{ redirectTo: string }> | null,
  formData: FormData,
): Promise<ActionResult<{ redirectTo: string }>> {
  const requestHeaders = await headers();
  const ip = extractClientIp(
    new Request("http://localhost/sign-in", { headers: requestHeaders }),
  );

  try {
    await enforceSignInRateLimit(ip);
  } catch (err: unknown) {
    if (err instanceof AppError) {
      return {
        ok: false,
        error: { code: err.code, message: err.message },
      };
    }
    return {
      ok: false,
      error: { code: "INTERNAL", message: "Something went wrong." },
    };
  }

  const parsed = signInSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return {
      ok: false,
      error: {
        code: "VALIDATION",
        message: "Check your email and password.",
        fieldErrors: z.flattenError(parsed.error).fieldErrors as Record<
          string,
          string[] | undefined
        >,
      },
    };
  }

  const rawCallback = formData.get("callbackUrl");
  const redirectTo = normalizeCallbackUrl(
    typeof rawCallback === "string" ? rawCallback : undefined,
  );

  try {
    await signIn("credentials", {
      email: parsed.data.email,
      password: parsed.data.password,
      redirectTo,
    });
    return { ok: true, data: { redirectTo } };
  } catch (err: unknown) {
    unstable_rethrow(err);
    if (err instanceof AuthError) {
      return {
        ok: false,
        error: {
          code: "UNAUTHENTICATED",
          message: "Email or password is wrong.",
        },
      };
    }
    return {
      ok: false,
      error: {
        code: "INTERNAL",
        message: "Something went wrong.",
      },
    };
  }
}

export async function signInWithGitHubAction(formData: FormData): Promise<void> {
  const rawCallback = formData.get("callbackUrl");
  const redirectTo = normalizeCallbackUrl(
    typeof rawCallback === "string" ? rawCallback : undefined,
  );
  await signIn("github", { redirectTo });
}
