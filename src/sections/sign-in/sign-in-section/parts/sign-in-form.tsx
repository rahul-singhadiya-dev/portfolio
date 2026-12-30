"use client";

import { useActionState, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { signInWithPasswordAction } from "@/actions/auth/sign-in-user.action";
import { FieldError } from "@/components/feedback/field-error";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function SignInForm({ callbackUrl }: { callbackUrl: string }) {
  const [state, action, pending] = useActionState(signInWithPasswordAction, null);
  const [email, setEmail] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const errorMessage = state && !state.ok ? state.error.message : null;
  const fieldErrors = state && !state.ok ? state.error.fieldErrors : undefined;
  const isRateLimited = state && !state.ok && state.error.code === "RATE_LIMITED";

  return (
    <form action={action} className="flex flex-col gap-4" noValidate>
      <input type="hidden" name="callbackUrl" value={callbackUrl} />

      <div className="flex flex-col gap-2">
        <Label htmlFor="sign-in-email">Email</Label>
        <Input
          id="sign-in-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={Boolean(fieldErrors?.email)}
        />
        <FieldError message={fieldErrors?.email} />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="sign-in-password">Password</Label>
        <div className="relative">
          <Input
            id="sign-in-password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            required
            aria-invalid={Boolean(fieldErrors?.password)}
            className="pr-12"
          />
          <button
            type="button"
            onClick={() => setShowPassword((current) => !current)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute inset-y-0 right-0 inline-flex w-11 cursor-pointer items-center justify-center text-text-secondary hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary"
          >
            {showPassword ? (
              <EyeOff className="size-4" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Eye className="size-4" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
        <FieldError message={fieldErrors?.password} />
      </div>

      <FieldError message={errorMessage} />

      <Button
        type="submit"
        variant="primary"
        size="md"
        disabled={pending || Boolean(isRateLimited)}
        className="w-full"
      >
        {pending ? "Signing in" : "Sign in"}
      </Button>
    </form>
  );
}
