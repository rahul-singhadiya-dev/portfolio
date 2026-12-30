import { Card } from "@/components/ui/card";
import { GitHubSignInButton } from "@/sections/sign-in/sign-in-section/parts/github-sign-in-button";
import { SignInForm } from "@/sections/sign-in/sign-in-section/parts/sign-in-form";

export function SignInSection({ callbackUrl }: { callbackUrl: string }) {
  return (
    <section className="flex flex-col items-center gap-6">
      <svg viewBox="0 0 64 64" className="size-12 text-text-primary" aria-hidden="true">
        <path
          d="M8 48V16H15A8 8 0 0 1 15 32H8H14L23.24 48H48A8 8 0 0 0 48 32H44A8 8 0 0 1 44 16H56"
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="flex flex-col gap-1 text-center">
        <h1 className="font-display text-[31px] leading-[1.1] font-bold tracking-[-0.02em] text-text-primary">
          Sign in
        </h1>
        <p className="text-base text-text-secondary">For the site owner.</p>
      </div>

      <GitHubSignInButton callbackUrl={callbackUrl} />

      <div className="flex w-full items-center gap-3 text-[13px] text-text-secondary">
        <span className="h-px flex-1 bg-border" aria-hidden="true" />
        <span>or</span>
        <span className="h-px flex-1 bg-border" aria-hidden="true" />
      </div>

      <Card variant="flat" className="w-full">
        <SignInForm callbackUrl={callbackUrl} />
      </Card>
    </section>
  );
}
