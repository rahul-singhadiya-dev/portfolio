import type { Metadata } from "next";
import { ErrorState } from "@/components/error-state";
import { buildPageMetadata } from "@/lib/metadata";
import { AuthCard } from "@/app/(auth)/_components/auth-card";
import { SignOutButton } from "@/app/(auth)/admin/access-denied/_components/sign-out-button";

export const metadata: Metadata = buildPageMetadata({
  title: "Access denied | RS",
  description: "This area of the RS portfolio is private.",
  canonical: "/admin/access-denied",
  noIndex: true,
});

export default function AccessDeniedPage() {
  return (
    <AuthCard>
      <ErrorState
        variant="access-denied"
        compact
        actionSlot={<SignOutButton />}
      />
    </AuthCard>
  );
}
