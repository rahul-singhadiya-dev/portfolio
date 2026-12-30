import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { BrandIcon } from "@/components/shared/social/brand-icon";
import type { PublicSocialLink } from "@/types/portfolio.types";

type SocialLinksProps = {
  links: readonly PublicSocialLink[];
  email?: string | null;
  variant?: "outline" | "quiet";
};

export function SocialLinks({
  links,
  email,
  variant = "outline",
}: SocialLinksProps) {
  return (
    <ul className="flex flex-wrap items-center gap-2" aria-label="Social links">
      {links.map((link) => (
        <li key={link.id}>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button asChild variant={variant === "outline" ? "icon" : "quiet"} size="icon">
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Rahul on ${link.label} (opens in a new tab)`}
                >
                  <BrandIcon name={link.platform} />
                </a>
              </Button>
            </TooltipTrigger>
            <TooltipContent>{link.label}</TooltipContent>
          </Tooltip>
        </li>
      ))}
      {email ? (
        <li>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button asChild variant={variant === "outline" ? "icon" : "quiet"} size="icon">
                <a href={`mailto:${email}`} aria-label="Email Rahul">
                  <BrandIcon name="EMAIL" />
                </a>
              </Button>
            </TooltipTrigger>
            <TooltipContent>Email</TooltipContent>
          </Tooltip>
        </li>
      ) : null}
    </ul>
  );
}
