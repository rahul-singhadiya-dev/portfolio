import { connection, NextResponse } from "next/server";
import { notFound } from "next/navigation";
import { getResumeUrl } from "@/lib/data/cached/resume";

export async function GET() {
  await connection();
  const resumeUrl = await getResumeUrl();

  if (!resumeUrl) {
    notFound();
  }

  return NextResponse.redirect(resumeUrl, {
    status: 307,
    headers: {
      "X-Robots-Tag": "noindex",
      "Cache-Control": "no-store",
    },
  });
}
