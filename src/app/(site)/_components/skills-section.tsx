import { Reveal } from "@/components/reveal";
import {
  SkillMarquee,
  type SkillItem,
} from "@/app/(site)/_components/skill-marquee";

export function SkillsSection({ skills }: { skills: SkillItem[] }) {
  if (skills.length === 0) return null;

  return (
    <section aria-labelledby="skills-heading" className="mt-20 sm:mt-24">
      <Reveal variant="line">
        <h2 id="skills-heading" className="t-h2 text-text-primary">
          Skills
        </h2>
      </Reveal>

      <div className="mt-6">
        <SkillMarquee skills={skills} />
      </div>
    </section>
  );
}
