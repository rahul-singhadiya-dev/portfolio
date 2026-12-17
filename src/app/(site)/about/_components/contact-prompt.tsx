import { Reveal } from "@/components/reveal";
import { TransitionLink } from "@/components/transition-link";

export function ContactPrompt() {
  return (
    <Reveal className="mt-16">
      <div className="flex flex-col items-start justify-between gap-5 rounded-[var(--radius-card)] bg-card p-6 text-on-card sm:flex-row sm:items-center sm:p-8">
        <p className="t-h3 text-on-card">Have a role or project in mind?</p>
        <TransitionLink
          href="/contact"
          className="t-button inline-flex h-[52px] w-full shrink-0 items-center justify-center rounded-[var(--radius-pill)] bg-on-card px-6 text-card transition-[transform,opacity] duration-200 hover:opacity-90 active:scale-[0.97] sm:w-auto"
        >
          Contact me
        </TransitionLink>
      </div>
    </Reveal>
  );
}
