import type { Metadata } from "next";
import { Toaster } from "@/components/toaster";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-dvh bg-background text-text-primary">
      {children}
      <Toaster />
    </div>
  );
}
