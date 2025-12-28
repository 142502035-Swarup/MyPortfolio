import { Section } from "../section";
import { skills } from "@/data/content";

export function SkillsSection() {
  return (
    <Section id="skills" title="Skills & Tools">
      {Object.entries(skills).map(([category, items]) => (
        <div key={category} className="mb-6">
          <h3 className="text-xl font-semibold capitalize">{category}</h3>
          <div className="flex flex-wrap gap-2 mt-2">
            {items.map((skill) => (
              <span key={skill} className="bg-slate-800 px-3 py-1 rounded text-slate-200 text-sm">
                {skill}
              </span>
            ))}
          </div>
        </div>
      ))}
    </Section>
  );
}
