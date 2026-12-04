"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AuthCard } from "@/app/(auth)/_components/auth-card";

export function LoginForm({ fromAdmin }: { fromAdmin: boolean }) {
  const router = useRouter();

  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);
  const [githubLoading, setGithubLoading] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const [shakeKey, setShakeKey] = React.useState(0);
  const [cooldownSeconds, setCooldownSeconds] = React.useState(0);

  React.useEffect(() => {
    if (cooldownSeconds <= 0) return;
    const timer = setInterval(() => {
      setCooldownSeconds((s) => Math.max(0, s - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldownSeconds]);

  function formatCountdown(totalSeconds: number) {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins}:${String(secs).padStart(2, "0")}`;
  }

  async function handleGitHubSignIn() {
    setGithubLoading(true);
    setErrorMessage(null);
    try {
      const res = await fetch("/api/auth/sign-in/social", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          provider: "github",
          callbackURL: "/admin",
        }),
      });
      const data = (await res.json()) as { url?: string };
      if (data.url) {
        window.location.assign(data.url);
        return;
      }
      setGithubLoading(false);
      setErrorMessage("Couldn't reach GitHub. Try again.");
    } catch {
      setGithubLoading(false);
      setErrorMessage("Couldn't reach GitHub. Try again.");
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (cooldownSeconds > 0) return;

    setSubmitting(true);
    setErrorMessage(null);

    try {
      const res = await fetch("/api/auth/sign-in/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          password,
          callbackURL: "/admin",
        }),
      });

      if (res.status === 429) {
        const retryAfter = Number(res.headers.get("Retry-After") ?? "300");
        setCooldownSeconds(Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter : 300);
        setShakeKey((k) => k + 1);
        setSubmitting(false);
        return;
      }

      if (!res.ok) {
        setErrorMessage("Email or password is incorrect.");
        setShakeKey((k) => k + 1);
        setSubmitting(false);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setErrorMessage("Email or password is incorrect.");
      setShakeKey((k) => k + 1);
      setSubmitting(false);
    }
  }

  const isLoading = submitting || githubLoading;
  const isRateLimited = cooldownSeconds > 0;

  return (
    <AuthCard loading={isLoading} shakeKey={shakeKey}>
      <h1 className="t-h2 text-text-primary">Admin sign in</h1>
      <p className="t-body-sm mt-2 text-text-secondary">
        {fromAdmin
          ? "Please sign in to continue."
          : "This area is for the site owner."}
      </p>

      <div className="mt-6">
        <Button
          type="button"
          variant="primary"
          size="md"
          disabled={isLoading}
          onClick={handleGitHubSignIn}
          className="w-full"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M9 19C4.5 20.5 4.5 16.5 3 16M15 21V17.5C15 16.5 15.1 16.1 14.5 15.5C17.3 15.2 20 14.1 20 9.5C20 8.2 19.5 7 18.7 6.1C19 5.3 19 4.2 18.6 3.3C18.6 3.3 17.5 3 15 4.7C13.1 4.2 10.9 4.2 9 4.7C6.5 3 5.4 3.3 5.4 3.3C5 4.2 5 5.3 5.3 6.1C4.5 7 4 8.2 4 9.5C4 14.1 6.7 15.2 9.5 15.5C8.9 16.1 8.9 16.7 9 17.5V21"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>
            {githubLoading ? "Redirecting to GitHub..." : "Continue with GitHub"}
          </span>
        </Button>
      </div>

      <p className="t-caption my-4 text-center text-text-secondary">or</p>

      {isRateLimited ? (
        <p
          role="status"
          className="t-body-sm mb-4 flex items-center gap-2 text-warning"
        >
          Too many attempts. Try again in {formatCountdown(cooldownSeconds)}.
        </p>
      ) : errorMessage ? (
        <p
          role="alert"
          className="t-body-sm mb-4 flex items-center gap-2 text-danger"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M4 4L12 12M12 4L4 12"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </svg>
          <span>{errorMessage}</span>
        </p>
      ) : null}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="login-email">Email</Label>
          <Input
            id="login-email"
            type="email"
            autoComplete="email"
            required
            autoFocus
            disabled={isLoading || isRateLimited}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="login-password">Password</Label>
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="t-button text-text-secondary hover:text-text-primary cursor-pointer"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          <Input
            id="login-password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            required
            disabled={isLoading || isRateLimited}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <Button
          type="submit"
          variant="outline"
          size="md"
          disabled={isLoading || isRateLimited}
          className="mt-2 w-full border-0 bg-background hover:bg-primary hover:text-on-primary"
        >
          {submitting ? "Signing in..." : "Sign in"}
        </Button>
      </form>

      <p className="t-caption mt-5 text-text-secondary">
        Forgot your password? Sign in with GitHub instead.
      </p>
    </AuthCard>
  );
}
