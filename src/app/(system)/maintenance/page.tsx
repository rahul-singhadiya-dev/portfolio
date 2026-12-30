import type { Metadata } from "next";
import { StatusMessage } from "@/components/feedback/status-message";

export const metadata: Metadata = {
  title: "Back soon",
  robots: { index: false, follow: false },
};

export default function MaintenancePage() {
  return (
    <StatusMessage
      title="Back soon."
      description="The site is being updated."
      actionLabel="Check again"
      actionHref="/"
    />
  );
}
