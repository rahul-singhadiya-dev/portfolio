import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/data/uncached/admin-session";
import { AccountCredentialsForm } from "@/app/(admin)/admin/settings/_components/account-credentials-form";
import { ExportPanel } from "@/app/(admin)/admin/settings/_components/export-panel";

export async function AdminSettingsContent() {
  const session = await getAdminSession();

  if (session.status === "unauthenticated") {
    redirect("/admin/login?from=admin");
  }

  if (session.status === "forbidden") {
    redirect("/admin/access-denied");
  }

  return (
    <>
      <ExportPanel email={session.user.email} />
      <AccountCredentialsForm currentEmail={session.user.email} />
    </>
  );
}
