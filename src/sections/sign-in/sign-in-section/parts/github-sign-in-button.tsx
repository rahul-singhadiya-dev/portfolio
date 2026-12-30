"use client";

import { useFormStatus } from "react-dom";
import { signInWithGitHubAction } from "@/actions/auth/sign-in-user.action";
import { BrandIcon } from "@/components/shared/social/brand-icon";
import { Button } from "@/components/ui/button";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      variant="outline"
      size="md"
      disabled={pending}
      className="w-full"
    >
      <BrandIcon name="GITHUB" className="size-4" />
      {pending ? "Opening GitHub" : "Continue with GitHub"}
    </Button>
  );
}

export function GitHubSignInButton({ callbackUrl }: { callbackUrl: string }) {
  return (
    <form action={signInWithGitHubAction} className="w-full">
      <input type="hidden" name="callbackUrl" value={callbackUrl} />
      <SubmitButton />
    </form>
  );
}
