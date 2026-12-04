import { SocialPlatform } from "@prisma/client";
import { cn } from "@/lib/utils";

export interface SocialLinkItem {
  id: string;
  platform: SocialPlatform;
  url: string;
  handle: string;
}

const LABELS: Record<SocialPlatform, string> = {
  GITHUB: "Rahul on GitHub",
  LINKEDIN: "Rahul on LinkedIn",
  X: "Rahul on X",
  EMAIL: "Email Rahul",
};

function SocialGlyph({ platform }: { platform: SocialPlatform }) {
  switch (platform) {
    case "GITHUB":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M9 19C4.5 20.5 4.5 16.5 3 16M15 21V17.5C15 16.5 15.1 16.1 14.5 15.5C17.3 15.2 20 14.1 20 9.5C20 8.2 19.5 7 18.7 6.1C19 5.3 19 4.2 18.6 3.3C18.6 3.3 17.5 3 15 4.7C13.1 4.2 10.9 4.2 9 4.7C6.5 3 5.4 3.3 5.4 3.3C5 4.2 5 5.3 5.3 6.1C4.5 7 4 8.2 4 9.5C4 14.1 6.7 15.2 9.5 15.5C8.9 16.1 8.9 16.7 9 17.5V21"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "LINKEDIN":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="3" stroke="currentColor" strokeWidth="1.75" />
          <path d="M8 11V16.5M8 8V8.1M12 16.5V11M12 13C12 11.5 13 10.8 14.2 10.8C15.5 10.8 16 11.7 16 13.2V16.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "X":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4.5 4.5L19.5 19.5M19.5 4.5L4.5 19.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </svg>
      );
    case "EMAIL":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" stroke="currentColor" strokeWidth="1.75" />
          <path d="M4.5 7L12 12.5L19.5 7" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

export function SocialIconBar({
  links,
  variant = "on-ground",
  className,
}: {
  links: SocialLinkItem[];
  variant?: "on-card" | "on-ground";
  className?: string;
}) {
  if (links.length === 0) return null;

  return (
    <ul className={cn("flex flex-wrap items-center gap-2 sm:gap-3", className)}>
      {links.map((link) => {
        const isEmail = link.platform === SocialPlatform.EMAIL;
        const href = isEmail ? `mailto:${link.url}` : link.url;
        const label = LABELS[link.platform];

        return (
          <li key={link.id}>
            <a
              href={href}
              aria-label={label}
              title={label}
              {...(!isEmail
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className={cn(
                "inline-flex h-[44px] w-[44px] items-center justify-center rounded-[var(--radius-field)] transition-[background-color,color,transform] duration-200 hover:-translate-y-0.5 active:scale-95",
                variant === "on-card"
                  ? "bg-on-card/12 text-on-card hover:bg-on-card hover:text-card"
                  : "bg-background text-text-primary hover:bg-primary hover:text-on-primary",
              )}
            >
              <SocialGlyph platform={link.platform} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
