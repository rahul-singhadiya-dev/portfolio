import type { Metadata } from "next";

export function getSiteUrl(): string {
  return (
    process.env.BETTER_AUTH_URL?.replace(/\/$/, "") ??
    "https://rahulsinghadiya.dev"
  );
}

export function buildPageMetadata(input: {
  title: string;
  description: string;
  canonical?: string;
  image?: string;
  noIndex?: boolean;
}): Metadata {
  return {
    title: input.title,
    description: input.description,
    ...(input.canonical ? { alternates: { canonical: input.canonical } } : {}),
    ...(input.noIndex
      ? { robots: { index: false, follow: false } }
      : {}),
    openGraph: {
      title: input.title,
      description: input.description,
      type: "website",
      ...(input.canonical ? { url: input.canonical } : {}),
      ...(input.image ? { images: [{ url: input.image, width: 1200, height: 630 }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description: input.description,
      ...(input.image ? { images: [input.image] } : {}),
    },
  };
}

export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
