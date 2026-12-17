import { Reveal } from "@/components/reveal";
import { RSMonogram } from "@/components/rs-monogram";
import {
  SocialIconBar,
  type SocialLinkItem,
} from "@/app/(site)/_components/social-icon-bar";

export function SiteFooter({
  links,
  year,
}: {
  links: SocialLinkItem[];
  year: number;
}) {
  return (
    <footer className="mt-24 sm:mt-32">
      <Reveal>
        <div className="rounded-[var(--radius-card)] bg-surface p-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <RSMonogram size="md" href="/" />
              <span className="t-h3 text-text-primary">Rahul Singhadiya</span>
            </div>

            <SocialIconBar links={links} variant="on-ground" />
          </div>

          <p className="t-caption mt-6 text-text-secondary">
            © {year} Rahul Singhadiya
          </p>
        </div>
      </Reveal>
    </footer>
  );
}
