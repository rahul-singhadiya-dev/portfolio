"use client";

import * as React from "react";
import { SocialPlatform } from "@prisma/client";
import { Reveal } from "@/components/reveal";
import type { SocialLinkItem } from "@/app/(site)/_components/social-icon-bar";

const PLATFORM_LABELS: Record<SocialPlatform, string> = {
  EMAIL: "Email",
  GITHUB: "GitHub",
  LINKEDIN: "LinkedIn",
  X: "X",
};

function ContactGlyph({ platform }: { platform: SocialPlatform }) {
  switch (platform) {
    case "EMAIL":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" stroke="currentColor" strokeWidth="1.75" />
          <path d="M4.5 7L12 12.5L19.5 7" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "GITHUB":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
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
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="3" stroke="currentColor" strokeWidth="1.75" />
          <path d="M8 11V16.5M8 8V8.1M12 16.5V11M12 13C12 11.5 13 10.8 14.2 10.8C15.5 10.8 16 11.7 16 13.2V16.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "X":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4.5 4.5L19.5 19.5M19.5 4.5L4.5 19.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
  }
}

export function ContactLinkList({ links }: { links: SocialLinkItem[] }) {
  const [copied, setCopied] = React.useState(false);

  async function handleCopyEmail(email: string) {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures in restricted browsers
    }
  }

  return (
    <ul className="flex flex-col gap-3">
      {links.map((link, index) => {
        const isEmail = link.platform === SocialPlatform.EMAIL;
        const href = isEmail ? `mailto:${link.url}` : link.url;
        const label = PLATFORM_LABELS[link.platform];

        return (
          <li key={link.id}>
            <Reveal delay={index * 0.06} mount>
              <div className="group relative flex min-h-[72px] items-center justify-between gap-4 overflow-hidden rounded-[var(--radius-card)] bg-surface px-4 py-3 sm:min-h-[80px] sm:px-5">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 origin-bottom translate-y-full bg-primary transition-transform duration-300 ease-out group-hover:translate-y-0 group-focus-within:translate-y-0"
                />

                <a
                  href={href}
                  {...(!isEmail
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="relative z-10 flex min-w-0 flex-1 items-center gap-4"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--radius-field)] bg-background text-text-primary transition-colors duration-300 group-hover:bg-on-primary group-hover:text-primary">
                    <ContactGlyph platform={link.platform} />
                  </span>

                  <span className="min-w-0">
                    <span className="t-h3 block text-text-primary transition-colors duration-300 group-hover:text-on-primary">
                      {label}
                    </span>
                    <span className="t-body-sm block truncate text-text-secondary transition-colors duration-300 group-hover:text-on-primary/80">
                      {link.handle}
                    </span>
                  </span>
                </a>

                <div className="relative z-10 shrink-0">
                  {isEmail ? (
                    <button
                      type="button"
                      onClick={() => handleCopyEmail(link.url)}
                      className="t-button inline-flex h-[44px] items-center gap-1.5 rounded-[var(--radius-pill)] bg-background px-4 text-text-primary transition-colors duration-200 hover:bg-on-primary hover:text-primary cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                            <path d="M3.5 8.5L6.5 11.5L12.5 4.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          <span>Copied</span>
                        </>
                      ) : (
                        <span>Copy</span>
                      )}
                    </button>
                  ) : (
                    <span
                      aria-hidden="true"
                      className="inline-flex h-[44px] w-[44px] items-center justify-center text-text-secondary transition-colors duration-300 group-hover:text-on-primary"
                    >
                      <svg width="18" height="18" viewBox="0 0 16 16" fill="none">
                        <path
                          d="M5 11L11 5M11 5H6M11 5V10"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  )}
                </div>
              </div>
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}
