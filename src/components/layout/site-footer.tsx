import Link from "next/link";
import { SocialLinks } from "@/components/shared/social/social-links";
import type { PublicSocialLink } from "@/types/portfolio.types";

type SiteFooterProps = {
  links: readonly PublicSocialLink[];
  email?: string | null;
  tagline?: string;
};

export function SiteFooter({
  links,
  email,
  tagline = "Pick a role. See the work.",
}: SiteFooterProps) {
  return (
    <footer className="border-t border-border bg-background pb-20 sm:pb-0">
      <div className="mx-auto flex max-w-[768px] flex-col gap-6 px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <svg
            viewBox="0 0 64 64"
            className="size-6 shrink-0 text-text-primary"
            aria-hidden="true"
          >
            <path
              d="M8 48V16H15A8 8 0 0 1 15 32H8H14L23.24 48H48A8 8 0 0 0 48 32H44A8 8 0 0 1 44 16H56"
              fill="none"
              stroke="currentColor"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <SocialLinks links={links} email={email} variant="quiet" />
        </div>
        <div className="flex flex-col items-center justify-between gap-2 text-[13px] text-text-secondary sm:flex-row">
          <div className="flex items-center gap-4">
            <p>{`© 2026 Rahul Singhadiya`}</p>
            <Link
              href="/privacy"
              className="underline-offset-4 transition-colors hover:text-text-primary hover:underline"
            >
              Privacy
            </Link>
          </div>
          <p>{tagline}</p>
        </div>
      </div>
    </footer>
  );
}
