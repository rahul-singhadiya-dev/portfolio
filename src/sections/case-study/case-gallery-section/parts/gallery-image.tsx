"use client";

import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { PublicProjectImage } from "@/types/portfolio.types";

type GalleryImageProps = {
  image: PublicProjectImage;
};

export function GalleryImage({ image }: GalleryImageProps) {
  return (
    <Dialog>
      <figure className="flex flex-col gap-2">
        <DialogTrigger asChild>
          <button
            type="button"
            aria-label={`Enlarge screenshot: ${image.altText}`}
            className="group relative aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-[12px] bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Image
              src={image.url}
              alt={image.altText}
              fill
              sizes="(max-width: 639px) 100vw, 342px"
              className="object-cover transition-transform duration-300 ease-[var(--ease-brand)] group-hover:scale-[1.02]"
            />
          </button>
        </DialogTrigger>
        <figcaption className="text-[13px] text-text-secondary">
          {image.altText}
        </figcaption>
      </figure>

      <DialogContent>
        <DialogTitle>{image.altText}</DialogTitle>
        <DialogDescription className="sr-only">
          Full-size project screenshot
        </DialogDescription>
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[12px] bg-surface">
          <Image
            src={image.url}
            alt={image.altText}
            fill
            sizes="(max-width: 960px) 100vw, 912px"
            className="object-contain"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
