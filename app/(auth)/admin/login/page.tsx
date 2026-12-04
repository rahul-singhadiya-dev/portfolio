import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/data/uncached/admin-session";
import { buildPageMetadata } from "@/lib/metadata";
import { LoginForm } from "@/app/(auth)/admin/login/_components/login-form";
import { parseLoginSearchParams } from "@/app/(auth)/admin/login/_lib/search-params";

export const metadata: Metadata = buildPageMetadata({
  title: "Admin sign in | RS",
  description: "Sign in to edit the RS portfolio site.",
  canonical: "/admin/login",
  noIndex: true,
});

async function LoginContent({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [session, rawSearch] = await Promise.all([
    getAdminSession(),
    searchParams,
  ]);

  if (session.status === "authenticated") {
    redirect("/admin");
  }

  if (session.status === "forbidden") {
    redirect("/admin/access-denied");
  }

  const { fromAdmin } = parseLoginSearchParams(rawSearch);
  return <LoginForm fromAdmin={fromAdmin} />;
}

export default function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<div className="h-[480px] rounded-[var(--radius-card)] bg-surface" />}>
      <LoginContent searchParams={searchParams} />
    </Suspense>
  );
}
