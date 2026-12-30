import "server-only";
import { connection } from "next/server";
import { SITE_DEFAULTS } from "@/config/site-defaults";
import { requireAdminPage } from "@/lib/auth/require-admin";
import { prisma } from "@/lib/db/client";

export async function getAdminSiteContent() {
  await connection();
  await requireAdminPage("/admin/content");

  const rows = await prisma.siteContent.findMany({
    select: { key: true, value: true },
  });
  const storedByKey = new Map(rows.map((row) => [row.key, row.value]));

  return Object.entries(SITE_DEFAULTS).map(([key, defaultValue]) => ({
    key,
    defaultValue,
    value: storedByKey.get(key) ?? defaultValue,
  }));
}
