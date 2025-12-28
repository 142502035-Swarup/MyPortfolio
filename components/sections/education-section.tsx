import { Section } from "../section";
import { education } from "@/data/content";

export function EducationSection() {
  return (
    <Section id="education" title="Education">
      <div className="grid md:grid-cols-2 gap-6">
        {education.map((edu, idx) => (
          <div key={idx} className="bg-slate-900/60 p-5 rounded-lg border border-slate-800">
            <h3 className="text-xl font-semibold">{edu.degree}</h3>
            <p className="text-sm text-slate-400">{edu.institute}</p>
            <p className="text-xs text-slate-500 mb-2">{edu.duration}</p>
            <ul className="text-slate-300 text-sm space-y-1">
              {edu.details.map((d, i) => (
                <li key={i}>• {d}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

