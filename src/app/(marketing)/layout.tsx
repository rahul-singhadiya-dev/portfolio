import { Suspense } from "react";
import { BottomNav } from "@/components/layout/bottom-nav";
import { SiteFooter } from "@/components/layout/site-footer";
import { SkipLink } from "@/components/layout/skip-link";
import { TopNav } from "@/components/layout/top-nav";
import { AnalyticsScript } from "@/components/providers/analytics-script";
import { getPublicSiteContent } from "@/lib/data/cached/content/site-content";
import { listPublicSocialLinks } from "@/lib/data/cached/links/social-links";
import { getPublicProfile } from "@/lib/data/cached/profile/profile";

function TopNavFallback() {
  return <div aria-hidden="true" className="h-14 w-full bg-background sm:h-16" />;
}

export default async function MarketingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [socialLinks, profile, content] = await Promise.all([
    listPublicSocialLinks(),
    getPublicProfile(),
    getPublicSiteContent(),
  ]);

  return (
    <>
      <SkipLink />
      <Suspense fallback={<TopNavFallback />}>
        <TopNav />
      </Suspense>
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <SiteFooter
        links={socialLinks}
        email={profile?.email ?? null}
        tagline={content["footer.tagline"]}
      />
      <Suspense fallback={null}>
        <BottomNav />
      </Suspense>
      <AnalyticsScript />
    </>
  );
}
