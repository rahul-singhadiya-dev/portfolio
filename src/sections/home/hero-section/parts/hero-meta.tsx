import { Mail, MapPin, User } from "lucide-react";

type HeroMetaProps = {
  location: string;
  email: string;
  pronouns: string | null;
};

export function HeroMeta({ location, email, pronouns }: HeroMetaProps) {
  return (
    <dl className="flex flex-col gap-2 text-[13px] text-text-secondary">
      {location ? (
        <div className="flex items-center gap-2">
          <MapPin className="size-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          <dt className="sr-only">Location</dt>
          <dd className="min-w-0 truncate">{location}</dd>
        </div>
      ) : null}
      {email ? (
        <div className="flex items-center gap-2">
          <Mail className="size-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          <dt className="sr-only">Email</dt>
          <dd className="min-w-0 truncate">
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
        <div className="flex items-center gap-2">
          <User className="size-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          <dt className="sr-only">Pronouns</dt>
          <dd className="min-w-0 truncate">{pronouns}</dd>
        </div>
      ) : null}
    </dl>
  );
}
