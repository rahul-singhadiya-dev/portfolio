import { Suspense } from "react";
import { cacheLife } from "next/cache";
import { getSocialLinks } from "@/lib/data/cached/links";
import { MobileDock } from "@/app/(site)/_components/mobile-dock";
import { PageTransition } from "@/app/(site)/_components/page-transition";
import { ScrollProgress } from "@/app/(site)/_components/scroll-progress";
import { SiteFooter } from "@/app/(site)/_components/site-footer";
import { SiteHeader } from "@/app/(site)/_components/site-header";

async function getCopyrightYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

async function FooterLoader() {
  const [links, year] = await Promise.all([
    getSocialLinks(),
    getCopyrightYear(),
  ]);
  return <SiteFooter links={links} year={year} />;
}

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <PageTransition>
      <ScrollProgress />
      <SiteHeader />

      <div className="mx-auto w-full max-w-[760px] px-6 pb-48 pt-6 sm:px-8 sm:pb-24 lg:px-0">
        <main id="main-content">{children}</main>
        <Suspense fallback={null}>
          <FooterLoader />
        </Suspense>
      </div>

      <Suspense fallback={null}>
        <MobileDock />
      </Suspense>
    </PageTransition>
  );
}
