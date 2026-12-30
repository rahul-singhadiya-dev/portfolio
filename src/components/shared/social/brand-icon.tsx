import { Link2, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

export type BrandIconName = "GITHUB" | "LINKEDIN" | "X" | "EMAIL" | "OTHER";

type BrandIconProps = {
  name: BrandIconName;
  className?: string;
};

export function BrandIcon({ name, className }: BrandIconProps) {
  const iconClass = cn("size-5 shrink-0", className);

  if (name === "GITHUB") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className={iconClass}
      >
        <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.19-3.37-1.19-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03a9.56 9.56 0 0 1 5 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
      </svg>
    );
  }

  if (name === "LINKEDIN") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className={iconClass}
      >
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14ZM8.34 17.5V9.97H5.83v7.53h2.51ZM7.08 8.94a1.46 1.46 0 1 0 0-2.92 1.46 1.46 0 0 0 0 2.92Zm11.09 8.56v-4.13c0-2.21-1.18-3.24-2.75-3.24a2.38 2.38 0 0 0-2.16 1.19v-1.02h-2.5v7.2h2.5v-3.98c0-1.05.2-2.06 1.5-2.06 1.28 0 1.3 1.2 1.3 2.13v3.91h2.11Z" />
      </svg>
    );
  }

  if (name === "X") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className={iconClass}
      >
        <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H2.67l7.73-8.84L2.25 2.25h6.83l4.71 6.23 4.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z" />
      </svg>
    );
  }

  if (name === "EMAIL") {
    return <Mail className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
  }

  return <Link2 className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
}
