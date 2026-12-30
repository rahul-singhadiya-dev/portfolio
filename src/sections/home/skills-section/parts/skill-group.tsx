import { Badge } from "@/components/ui/badge";

type SkillGroupProps = {
  roleName: string;
  skillNames: readonly string[];
};

export function SkillGroup({ roleName, skillNames }: SkillGroupProps) {
  return (
    <div className="grid grid-cols-1 gap-3 border-t border-border py-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:items-start sm:gap-6">
      <h3 className="font-display text-base leading-[1.3] font-semibold text-text-primary sm:text-[18px]">
        {roleName}
      </h3>
      <ul className="flex flex-wrap items-center gap-2">
        {skillNames.map((name) => (
          <li key={name}>
            <Badge variant="outline" className="border-border-control/40 text-text-primary">
              {name}
            </Badge>
          </li>
        ))}
      </ul>
    </div>
  );
}
