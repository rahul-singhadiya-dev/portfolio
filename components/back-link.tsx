import Link from "next/link";
import { TransitionLink } from "@/components/transition-link";
import { cn } from "@/lib/utils";

interface BackLinkProps {
  href: string;
  label: string;
  useTransition?: boolean;
  className?: string;
}

export function BackLink({
  href,
  label,
  useTransition = true,
  className,
}: BackLinkProps) {
  const classes = cn(
    "t-button group inline-flex h-[44px] items-center gap-2 rounded-[var(--radius-pill)] bg-surface px-4 text-text-primary transition-[background-color,color,transform] duration-200 hover:bg-primary hover:text-on-primary active:scale-[0.97]",
    className,
  );

  const content = (
    <>
      <svg
        width="14"
        height="14"
        viewBox="0 0 14 14"
        fill="none"
        aria-hidden="true"
        className="transition-transform duration-200 group-hover:-translate-x-1"
      >
        <path
          d="M9 2.5L4.5 7L9 11.5"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span>{label}</span>
    </>
  );

  if (useTransition) {
    return (
      <TransitionLink href={href} className={classes}>
        {content}
      </TransitionLink>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
