import { redirect } from "next/navigation";
import { getAdminContent } from "@/lib/data/uncached/admin-content";
import { getAdminSession } from "@/lib/data/uncached/admin-session";
import { AdminTabsView } from "@/app/(admin)/admin/_components/admin-tabs-view";

export async function AdminDashboardContent() {
  const session = await getAdminSession();

  if (session.status === "unauthenticated") {
    redirect("/admin/login?from=admin");
  }

  if (session.status === "forbidden") {
    redirect("/admin/access-denied");
  }

  const data = await getAdminContent();
  return <AdminTabsView data={data} />;
}
