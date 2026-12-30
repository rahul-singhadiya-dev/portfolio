import { Suspense } from "react";
import type { Metadata } from "next";
import { parseSignInCallbackUrl } from "@/app/(account)/sign-in/_lib/search-params";
import { SignInSection } from "@/sections/sign-in/sign-in-section/sign-in-section";

export const metadata: Metadata = {
  title: "Sign in",
  robots: { index: false, follow: false },
};

async function SignInContent({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const callbackUrl = parseSignInCallbackUrl(await searchParams);
  return <SignInSection callbackUrl={callbackUrl} />;
}

export default function SignInPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<SignInSection callbackUrl="/admin" />}>
      <SignInContent searchParams={searchParams} />
    </Suspense>
  );
}
