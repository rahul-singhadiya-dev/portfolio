import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { getProjectBySlug } from "@/lib/data/cached/project";
import { getProjectCategories } from "@/lib/data/cached/projects";
import { buildCategoryLabelMap } from "@/lib/project-categories";
import { OgImage } from "@/app/(site)/projects/[slug]/_components/og-image";
import { safeParseProjectSlug } from "@/app/(site)/projects/[slug]/_lib/params";

export const alt = "Project preview card";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

function loadOptionalFonts() {
  const fonts: Array<{
    name: string;
    data: ArrayBuffer;
    weight: 500 | 800;
    style: "normal";
  }> = [];

  try {
    const bricolagePath = path.join(
      process.cwd(),
      "public",
      "fonts",
      "BricolageGrotesque-ExtraBold.ttf",
    );
    if (fs.existsSync(bricolagePath)) {
      const buf = fs.readFileSync(bricolagePath);
      fonts.push({
        name: "Bricolage Grotesque",
        data: buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength),
        weight: 800,
        style: "normal",
      });
    }

    const geistPath = path.join(
      process.cwd(),
      "public",
      "fonts",
      "Geist-Medium.ttf",
    );
    if (fs.existsSync(geistPath)) {
      const buf = fs.readFileSync(geistPath);
      fonts.push({
        name: "Geist",
        data: buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength),
        weight: 500,
        style: "normal",
      });
    }
  } catch {
    // Fall back to default ImageResponse font when custom font binaries are absent
  }

  return fonts;
}

export default async function ProjectOpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug: rawSlug } = await params;
  const slug = safeParseProjectSlug(rawSlug);
  const [project, categories] = await Promise.all([
    slug ? getProjectBySlug(slug) : Promise.resolve(null),
    getProjectCategories(),
  ]);
  const fonts = loadOptionalFonts();

  return new ImageResponse(
    (
      <OgImage
        title={project?.title}
        category={project?.category}
        categoryLabels={buildCategoryLabelMap(categories)}
      />
    ),
    {
      ...size,
      ...(fonts.length > 0 ? { fonts } : {}),
    },
  );
}
