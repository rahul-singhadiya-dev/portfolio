import type { Metadata } from "next";
import { SocialPlatform } from "@prisma/client";
import { getSocialLinks } from "@/lib/data/cached/links";
import { buildPageMetadata, getSiteUrl, serializeJsonLd } from "@/lib/metadata";
import { PageIntro } from "@/app/(site)/_components/page-intro";
import { ContactLinkList } from "@/app/(site)/contact/_components/contact-link-list";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Rahul Singhadiya | Email, GitHub, LinkedIn",
  description:
    "Email Rahul Singhadiya or find him on GitHub, LinkedIn, and X to talk about a project or a role.",
  canonical: "/contact",
});

export default async function ContactPage() {
  const links = await getSocialLinks();
  const visibleLinks =
    links.length > 0
      ? links
      : [
          {
            id: "fallback-email",
            platform: SocialPlatform.EMAIL,
            url: "rahul@rahulsinghadiya.dev",
            handle: "rahul@rahulsinghadiya.dev",
          },
        ];

  const contactPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    url: `${getSiteUrl()}/contact`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(contactPageJsonLd) }}
      />
      <PageIntro
        title="Contact"
        subtitle="Email is the quickest way to reach me. You can also find me on GitHub, LinkedIn, and X."
      />
      <ContactLinkList links={visibleLinks} />
    </>
  );
}
