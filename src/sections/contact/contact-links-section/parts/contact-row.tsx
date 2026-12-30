import { ArrowUpRight } from "lucide-react";
import { BrandIcon, type BrandIconName } from "@/components/shared/social/brand-icon";
import { CopyEmailButton } from "@/components/shared/social/copy-email-button";

type ContactRowProps = {
  icon: BrandIconName;
  label: string;
  detail: string;
  href: string;
  external?: boolean;
  copyEmail?: string;
};

export function ContactRow({
  icon,
  label,
  detail,
  href,
  external = false,
  copyEmail,
}: ContactRowProps) {
  return (
    <div className="group flex min-h-16 items-center justify-between gap-4 border-b border-border px-1 py-3 transition-colors duration-160 hover:bg-surface/60">
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className="flex min-w-0 flex-1 items-center gap-4 rounded-[8px] py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <BrandIcon name={icon} className="text-text-primary" />
        <div className="flex min-w-0 flex-col">
          <span className="relative inline-block w-fit font-semibold text-text-primary">
            {label}
            <span
              aria-hidden="true"
              className="role-line block w-full origin-left scale-x-0 transition-transform duration-200 ease-[var(--ease-brand)] group-hover:scale-x-100"
            />
          </span>
          <span className="truncate text-[13px] text-text-secondary select-all">
            {detail}
          </span>
        </div>
      </a>

      <div className="flex shrink-0 items-center gap-2">
        {copyEmail ? <CopyEmailButton email={copyEmail} /> : null}
        {external ? (
          <ArrowUpRight
            className="size-4 text-text-secondary transition-transform duration-160 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-text-primary"
            strokeWidth={1.75}
            aria-hidden="true"
          />
        ) : null}
      </div>
    </div>
  );
}
