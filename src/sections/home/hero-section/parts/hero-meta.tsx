import { Mail, MapPin, User } from "lucide-react";

type HeroMetaProps = {
  location: string;
  email: string;
  pronouns: string | null;
};

export function HeroMeta({ location, email, pronouns }: HeroMetaProps) {
  return (
    <dl className="flex w-full min-w-0 flex-col gap-2 text-[13px] text-text-secondary">
      {location ? (
        <div className="flex min-w-0 items-center gap-2">
          <MapPin className="size-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          <dt className="sr-only">Location</dt>
          <dd className="min-w-0 break-words">{location}</dd>
        </div>
      ) : null}
      {email ? (
        <div className="flex min-w-0 items-start gap-2">
          <Mail className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          <dt className="sr-only">Email</dt>
          <dd className="min-w-0 break-all">
            <a
              href={`mailto:${email}`}
              className="text-text-secondary underline-offset-4 transition-colors hover:text-text-primary hover:underline"
            >
              {email}
            </a>
          </dd>
        </div>
      ) : null}
      {pronouns ? (
        <div className="flex min-w-0 items-center gap-2">
          <User className="size-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          <dt className="sr-only">Pronouns</dt>
          <dd className="min-w-0 break-words">{pronouns}</dd>
        </div>
      ) : null}
    </dl>
  );
}
