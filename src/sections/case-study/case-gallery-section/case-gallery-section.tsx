import { SectionHeading } from "@/components/shared/content/section-heading";
import { GalleryImage } from "@/sections/case-study/case-gallery-section/parts/gallery-image";
import type { PublicProjectImage } from "@/types/portfolio.types";

type CaseGallerySectionProps = {
  images: readonly PublicProjectImage[];
};

export function CaseGallerySection({ images }: CaseGallerySectionProps) {
  if (images.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="gallery-heading"
      className="bg-surface py-16 sm:py-20"
    >
      <div className="mx-auto flex max-w-[768px] flex-col gap-6 px-4 sm:px-6 lg:px-8">
        <SectionHeading headingId="gallery-heading" title="Screenshots" />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {images.map((image) => (
            <GalleryImage key={image.id} image={image} />
          ))}
        </div>
      </div>
    </section>
  );
}
