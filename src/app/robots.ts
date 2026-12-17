import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const origin =
    process.env.BETTER_AUTH_URL?.replace(/\/$/, "") ??
    "https://rahulsinghadiya.dev";

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/admin",
    },
    sitemap: `${origin}/sitemap.xml`,
  };
}
