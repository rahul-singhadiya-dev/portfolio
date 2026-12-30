import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import { MotionProvider } from "@/components/providers/motion-provider";
import { ServiceWorkerRegister } from "@/components/providers/service-worker-register";
import { StoreProvider } from "@/components/providers/store-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import "@/app/globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-bricolage",
  display: "swap",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-instrument",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Rahul Singhadiya: developer and BCA graduate",
    template: "%s | Singhadiya.dev",
  },
  description:
    "See Rahul Singhadiya's projects and skills by developer role, download his resume, and get in touch.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#0A0A0A" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bricolage.variable} ${instrument.variable}`}
    >
      <body className="flex min-h-dvh flex-col bg-background font-sans text-text-primary antialiased">
        <ThemeProvider>
          <StoreProvider>
            <MotionProvider>
              <TooltipProvider>
                {children}
                <Sonner />
                <ServiceWorkerRegister />
              </TooltipProvider>
            </MotionProvider>
          </StoreProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
