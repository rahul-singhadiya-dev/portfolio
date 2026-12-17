import type { Metadata } from "next";
import { Toaster } from "@/components/toaster";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-dvh w-full items-center justify-center bg-background px-6 py-12">
      <main className="w-full max-w-[440px]">{children}</main>
      <Toaster />
    </div>
  );
}
