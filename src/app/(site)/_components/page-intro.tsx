import { Reveal } from "@/components/reveal";

interface PageIntroProps {
  title: string;
  subtitle?: string;
}

export function PageIntro({ title, subtitle }: PageIntroProps) {
  return (
    <header className="mb-8 flex flex-col gap-3">
      <Reveal variant="line" mount>
        <h1 className="t-h1 text-text-primary">{title}</h1>
      </Reveal>
      {subtitle ? (
        <Reveal variant="line" delay={0.06} mount>
          <p className="t-body-lg max-w-[56ch] text-text-secondary">
            {subtitle}
          </p>
        </Reveal>
      ) : null}
    </header>
  );
}
