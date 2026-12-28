import { CascadeList } from '@/components/ui/cascade-list';
import { MonoTag } from '@/components/ui/mono-tag';

type SkillGroupProps = {
  label: string;
  skills: string[];
};

// Uma categoria de skills: rótulo mono na coluna esquerda (alinha com as datas da
// Timeline), chips MonoTag à direita. Sem o ▸, que marca só as seções. Apresentacional;
// a página resolve o label (messages) e a ordem (sortSkillGroups).
export function SkillGroup({ label, skills }: SkillGroupProps) {
  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-8">
      <h3 className="text-muted-foreground font-mono text-sm leading-6 font-medium whitespace-nowrap">
        {label}
      </h3>
      <CascadeList className="flex flex-wrap items-center gap-2">
        {skills.map((skill) => (
          <li key={skill}>
            <MonoTag size="sm">{skill}</MonoTag>
          </li>
        ))}
      </CascadeList>
    </div>
  );
}
