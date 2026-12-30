import type { Metadata } from "next";
import { getPublicSiteContent } from "@/lib/data/cached/content/site-content";
import { getPublicProfile } from "@/lib/data/cached/profile/profile";
import {
  PrivacySection,
  type PrivacyItem,
} from "@/sections/privacy/privacy-section/privacy-section";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "What Singhadiya.dev collects, what it stores in your browser, and how to ask questions.",
  alternates: { canonical: "/privacy" },
};

export default async function PrivacyPage() {
  const [content, profile] = await Promise.all([
    getPublicSiteContent(),
    getPublicProfile(),
  ]);

  const items: PrivacyItem[] = [
    { heading: "What you send", body: content["privacy.whatYouSend"] },
    {
      heading: "What is stored in your browser",
      body: content["privacy.browserStorage"],
    },
    { heading: "Cookies", body: content["privacy.cookies"] },
    { heading: "Server records", body: content["privacy.serverRecords"] },
    { heading: "Images", body: content["privacy.images"] },
  ];

  if (process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID?.trim()) {
    items.push({
      heading: "Visit counts",
      body: "I use Umami to count page views and contact clicks. It sets no cookies.",
    });
  }

  return (
    <PrivacySection
      heading={content["privacy.heading"]}
      items={items}
      contactEmail={profile?.email ?? "rahul@example.com"}
    />
  );
}
