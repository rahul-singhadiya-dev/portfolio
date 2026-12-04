import { Reveal } from "@/components/reveal";
import { AboutPhoto } from "@/app/(site)/about/_components/about-photo";

export function AboutBioSection({
  bio,
  photoUrl,
  photoAlt,
}: {
  bio: string;
  photoUrl: string | null;
  photoAlt: string | null;
}) {
  const paragraphs = bio
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <section aria-label="Biography">
      <Reveal mount>
        <div className="rounded-[var(--radius-card)] bg-surface p-6 sm:p-8">
          <div
            className={
              photoUrl
                ? "grid grid-cols-1 gap-6 sm:grid-cols-[220px_1fr] sm:items-start sm:gap-8"
                : "flex flex-col"
            }
          >
            {photoUrl ? (
              <AboutPhoto
                url={photoUrl}
                alt={photoAlt ?? "Portrait of Rahul Singhadiya"}
              />
            ) : null}

            <div className="flex flex-col gap-5">
              {paragraphs.map((paragraph, index) => (
                <Reveal key={index} variant="line" delay={index * 0.06} mount>
                  <p className="t-body-lg max-w-[56ch] text-text-primary">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
