import Link from "next/link";
import { cn } from "@/lib/utils";

interface RSMonogramProps {
  size?: "sm" | "md";
  href?: string;
  className?: string;
}

export function RSMonogram({
  size = "sm",
  href,
  className,
}: RSMonogramProps) {
  const dimension = size === "md" ? 56 : 40;
  const fontSize = size === "md" ? 24 : 17;

  const badge = (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-[var(--radius-field)] bg-primary text-on-primary transition-transform duration-200 hover:-rotate-6 active:scale-95",
        size === "md" ? "h-14 w-14" : "h-10 w-10",
        className,
      )}
    >
      <svg
        width={dimension}
        height={dimension}
        viewBox={`0 0 ${dimension} ${dimension}`}
        role="img"
        aria-label="RS, Rahul Singhadiya's logo"
        className="block"
      >
        <text
          x="50%"
          y="53%"
          dominantBaseline="middle"
          textAnchor="middle"
          fill="currentColor"
          style={{
            fontFamily: "var(--font-bricolage), sans-serif",
            fontWeight: 800,
            fontSize: `${fontSize}px`,
            letterSpacing: "-0.04em",
          }}
        >
          RS
        </text>
      </svg>
    </span>
  );

  if (href) {
    return (
      <Link
        href={href}
        aria-label="RS, Rahul Singhadiya's home"
        className="inline-flex rounded-[var(--radius-field)]"
      >
        {badge}
      </Link>
    );
  }

  return badge;
}
