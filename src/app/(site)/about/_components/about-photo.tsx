import Image from "next/image";
import { Reveal } from "@/components/reveal";

export function AboutPhoto({
  url,
  alt,
}: {
  url: string;
  alt: string;
}) {
  return (
    <Reveal variant="clip" mount>
      <div className="aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-media)] bg-background sm:w-[220px]">
        <Image
          src={url}
          alt={alt}
          width={440}
          height={550}
          priority
          sizes="(max-width: 640px) 100vw, 220px"
          className="h-full w-full object-cover"
        />
      </div>
    </Reveal>
  );
}
