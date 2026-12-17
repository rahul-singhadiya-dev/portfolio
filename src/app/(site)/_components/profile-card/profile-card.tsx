import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { CardTilt } from "@/app/(site)/_components/profile-card/card-tilt";
import { TypewriterText } from "@/app/(site)/_components/profile-card/typewriter-text";
import {
  SocialIconBar,
  type SocialLinkItem,
} from "@/app/(site)/_components/social-icon-bar";
import { StatusDot } from "@/app/(site)/_components/status-dot";

export interface ProfileCardData {
  name: string;
  role: string;
  description: string | null;
  location: string | null;
  pronouns: string | null;
  photoUrl: string | null;
  photoAlt: string | null;
  typingPhrases: string[];
  availabilityEnabled: boolean;
  availabilityText: string | null;
  resumeUrl: string | null;
}

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function MetaIcon({ type }: { type: "location" | "email" | "pronouns" }) {
  switch (type) {
    case "location":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 21C16 17 18.5 13.5 18.5 10C18.5 6.4 15.6 3.5 12 3.5C8.4 3.5 5.5 6.4 5.5 10C5.5 13.5 8 17 12 21Z"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <circle cx="12" cy="10" r="2.25" stroke="currentColor" strokeWidth="1.75" />
        </svg>
      );
    case "email":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" stroke="currentColor" strokeWidth="1.75" />
          <path d="M4.5 7L12 12.5L19.5 7" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "pronouns":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="8.5" r="3.5" stroke="currentColor" strokeWidth="1.75" />
          <path d="M5 19.5C5.8 16.5 8.5 15 12 15C15.5 15 18.2 16.5 19 19.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
  }
}

export function ProfileCard({
  profile,
  socialLinks,
  resumeHref,
}: {
  profile: ProfileCardData;
  socialLinks: SocialLinkItem[];
  resumeHref: string | null;
}) {
  const emailLink = socialLinks.find((l) => l.platform === "EMAIL");

  const roleItems = profile.role
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);

  const metaItems = [
    profile.location
      ? { key: "location" as const, label: "Location", value: profile.location }
      : null,
    emailLink
      ? {
          key: "email" as const,
          label: "Email",
          value: emailLink.url,
          href: `mailto:${emailLink.url}`,
        }
      : null,
    profile.pronouns
      ? { key: "pronouns" as const, label: "Pronouns", value: profile.pronouns }
      : null,
  ].filter((item): item is NonNullable<typeof item> => item !== null);

  return (
    <CardTilt>
      <section
        aria-label="Developer identity card"
        className="rounded-[var(--radius-card)] bg-card p-6 text-on-card sm:p-12"
      >
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-[200px_1fr] sm:gap-12">
          <div className="flex flex-col items-start">
            <div className="relative">
              <Reveal variant="clip" mount>
                <div className="h-24 w-24 overflow-hidden rounded-[var(--radius-pill)] border-2 border-on-card/25 bg-primary sm:h-40 sm:w-40">
                  {profile.photoUrl ? (
                    <Image
                      src={profile.photoUrl}
                      alt={profile.photoAlt ?? profile.name}
                      width={320}
                      height={320}
                      priority
                      sizes="(max-width: 640px) 96px, 160px"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-on-primary">
                      <span className="t-h1">{getInitials(profile.name)}</span>
                    </div>
                  )}
                </div>
              </Reveal>

              {profile.availabilityEnabled ? (
                <div className="absolute -bottom-1 left-14 sm:left-auto sm:-right-3">
                  <Reveal variant="pop" delay={0.18} mount>
                    <StatusDot
                      status="available"
                      variant="bubble"
                      label={profile.availabilityText ?? "Open to work"}
                    />
                  </Reveal>
                </div>
              ) : null}
            </div>

            {metaItems.length > 0 ? (
              <ul className="mt-6 hidden flex-col gap-3 sm:flex">
                {metaItems.map((item) => (
                  <li
                    key={item.key}
                    className="t-body-sm flex items-center gap-2 text-on-card-secondary"
                  >
                    <span aria-label={item.label} title={item.label}>
                      <MetaIcon type={item.key} />
                    </span>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="truncate hover:text-on-card hover:underline underline-offset-4"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span className="truncate">{item.value}</span>
                    )}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <div className="flex min-w-0 flex-col justify-between">
            <div>
              <Reveal variant="line" mount>
                <h1 className="t-h1 text-on-card">{profile.name}</h1>
              </Reveal>

              {roleItems.length > 0 ? (
                <Reveal variant="line" delay={0.06} mount>
                  <ul
                    aria-label="Roles"
                    className="mt-3 flex flex-wrap items-center gap-2"
                  >
                    {roleItems.map((item) => (
                      <li
                        key={item}
                        className="t-body-sm rounded-[var(--radius-pill)] bg-on-card/12 px-3.5 py-1 font-medium text-on-card"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ) : null}

              <div className="mt-3">
                <TypewriterText phrases={profile.typingPhrases} />
              </div>

              {profile.description ? (
                <Reveal variant="line" delay={0.12} mount>
                  <p className="t-body mt-4 max-w-[56ch] text-on-card-secondary">
                    {profile.description}
                  </p>
                </Reveal>
              ) : null}

              {metaItems.length > 0 ? (
                <ul className="mt-5 flex flex-col gap-3 sm:hidden">
                  {metaItems.map((item) => (
                    <li
                      key={item.key}
                      className="t-body-sm flex items-center gap-2 text-on-card-secondary"
                    >
                      <span aria-label={item.label} title={item.label}>
                        <MetaIcon type={item.key} />
                      </span>
                      {item.href ? (
                        <a href={item.href} className="truncate hover:text-on-card">
                          {item.value}
                        </a>
                      ) : (
                        <span className="truncate">{item.value}</span>
                      )}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>

            <div className="mt-6 flex flex-col gap-4 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
              <SocialIconBar links={socialLinks} variant="on-card" />

              {resumeHref ? (
                <Button
                  asChild
                  size="md"
                  className="group w-full bg-on-card text-card hover:bg-on-card/90 sm:w-auto"
                >
                  <a href={resumeHref}>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-y-0.5"
                    >
                      <path
                        d="M12 4V15M12 15L7.5 10.5M12 15L16.5 10.5M5 19.5H19"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>Download resume</span>
                  </a>
                </Button>
              ) : null}
            </div>
          </div>
        </div>
      </section>
    </CardTilt>
  );
}
