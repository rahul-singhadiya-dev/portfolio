import { TransitionLink } from "@/components/transition-link";

export function SectionLink({
  href,
  label,
}: {
  href: string;
  label: string;
}) {
  return (
    <TransitionLink
      href={href}
      className="t-button inline-flex h-[44px] items-center rounded-[var(--radius-pill)] bg-surface px-5 text-text-primary transition-[background-color,color,transform] duration-200 hover:bg-primary hover:text-on-primary active:scale-[0.97]"
    >
      {label}
    </TransitionLink>
  );
}
