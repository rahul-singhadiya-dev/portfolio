type StoryBlock = {
  heading: string;
  body: string;
};

type CaseStorySectionProps = {
  problem: string;
  solution: string;
  challenges: string | null;
};

export function CaseStorySection({
  problem,
  solution,
  challenges,
}: CaseStorySectionProps) {
  const blocks: StoryBlock[] = [
    { heading: "The problem", body: problem },
    { heading: "What I built", body: solution },
  ];

  if (challenges && challenges.trim().length > 0) {
    blocks.push({ heading: "What was hard", body: challenges });
  }

  return (
    <section aria-label="Project story" className="bg-background py-12 sm:py-16">
      <div className="mx-auto flex max-w-[768px] flex-col px-4 sm:px-6 lg:px-8">
        {blocks.map((block) => (
          <div
            key={block.heading}
            className="grid grid-cols-1 gap-3 border-t border-border py-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] sm:gap-6 sm:py-8"
          >
            <h2 className="font-display text-[20px] leading-[1.2] font-semibold tracking-[-0.01em] text-text-primary">
              {block.heading}
            </h2>
            <p className="max-w-[68ch] text-base whitespace-pre-line text-text-primary sm:text-[17px]">
              {block.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
