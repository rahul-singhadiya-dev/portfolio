import type { Metadata } from "next";
import { AccessDeniedSection } from "@/sections/access-denied/access-denied-section/access-denied-section";

export const metadata: Metadata = {
  title: "Private area",
  robots: { index: false, follow: false },
};

export default function AccessDeniedPage() {
  return <AccessDeniedSection />;
}
