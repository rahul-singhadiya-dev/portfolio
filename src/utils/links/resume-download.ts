export function sanitizeDownloadFileName(fileName: string): string {
  const withoutTraversal = fileName.replace(/\.\.+/g, "-");
  const cleaned = withoutTraversal
    .replace(/[^a-zA-Z0-9._-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^[.-]+/, "");
  const base = cleaned || "resume";
  return base.toLowerCase().endsWith(".pdf") ? base : `${base}.pdf`;
}

export function buildResumeDownloadUrl(rawUrl: string, fileName: string): string {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new Error("Stored resume URL is invalid.");
  }

  if (parsed.protocol !== "https:") {
    throw new Error("Stored resume URL must use HTTPS.");
  }

  const safeName = sanitizeDownloadFileName(fileName);
  if (parsed.hostname === "res.cloudinary.com" && parsed.pathname.includes("/upload/")) {
    // Cloudinary rejects dots/extensions inside fl_attachment:<name> on transformation URLs.
    const attachmentName =
      safeName.replace(/\.pdf$/i, "").replace(/\./g, "-") || "resume";
    const attachmentFlag = `fl_attachment:${encodeURIComponent(attachmentName)}`;
    if (!parsed.pathname.includes("/fl_attachment")) {
      parsed.pathname = parsed.pathname.replace("/upload/", `/upload/${attachmentFlag}/`);
    }
  }

  return parsed.toString();
}
