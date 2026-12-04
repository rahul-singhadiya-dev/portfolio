import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ErrorVariant =
  | "not-found"
  | "server-error"
  | "access-denied"
  | "maintenance";

const COPY_MAP: Record<
  ErrorVariant,
  { code: string; title: string; body: string; actionLabel: string }
> = {
  "not-found": {
    code: "404",
    title: "This page doesn't exist.",
    body: "The link may be old, or the project is still a draft.",
    actionLabel: "Back home",
  },
  "server-error": {
    code: "500",
    title: "Something broke on my side.",
    body: "Try again. If it keeps happening, email me.",
    actionLabel: "Try again",
  },
  "access-denied": {
    code: "403",
    title: "This area is private.",
    body: "You're signed in, but this account isn't the site owner's.",
    actionLabel: "Sign out",
  },
  maintenance: {
    code: "503",
    title: "Updating the site.",
    body: "A quick update is under way. It should be back in a few minutes.",
    actionLabel: "Refresh",
  },
};

interface ErrorStateProps {
  variant: ErrorVariant;
  compact?: boolean;
  actionHref?: string;
  onAction?: () => void;
  actionSlot?: React.ReactNode;
  emailHref?: string;
  className?: string;
}

export function ErrorState({
  variant,
  compact = false,
  actionHref,
  onAction,
  actionSlot,
  emailHref,
  className,
}: ErrorStateProps) {
  const copy = COPY_MAP[variant];

  return (
    <div className={cn("flex flex-col items-start text-left", className)}>
      <div
        className={cn(
          compact ? "t-h1" : "t-display",
          "flex select-none text-text-primary",
        )}
        aria-hidden="true"
      >
        {copy.code.split("").map((digit, index) => (
          <Reveal key={index} variant="pop" delay={index * 0.08} mount>
            <span>{digit}</span>
          </Reveal>
        ))}
      </div>

      <Reveal variant="line" delay={0.18} mount>
        <h1 className="t-h2 mt-5 text-text-primary">{copy.title}</h1>
      </Reveal>

      <Reveal variant="line" delay={0.24} mount>
        <p className="t-body mt-3 max-w-[56ch] text-text-secondary">
          {variant === "server-error" && emailHref ? (
            <>
              Try again. If it keeps happening,{" "}
              <a
                href={emailHref}
                className="underline underline-offset-4 hover:text-text-primary"
              >
                email
              </a>{" "}
              me.
            </>
          ) : (
            copy.body
          )}
        </p>
      </Reveal>

      <div className="mt-6 w-full sm:w-auto">
        {actionSlot ? (
          actionSlot
        ) : actionHref ? (
          <Button asChild size="md" className="w-full sm:w-auto">
            <Link href={actionHref}>{copy.actionLabel}</Link>
          </Button>
        ) : onAction ? (
          <Button
            type="button"
            size="md"
            onClick={onAction}
            className="w-full sm:w-auto"
          >
            {copy.actionLabel}
          </Button>
        ) : null}
      </div>
    </div>
  );
}
