import { Section } from "../section";
import { extracurriculars } from "@/data/content";

export function ExtrasSection() {
  return (
    <Section id="extras" title="Extra Curricular Activities">
      <ul className="space-y-2 text-slate-300">
        {extracurriculars.map((e, idx) => (
          <li key={idx}>• {e}</li>
        ))}
      </ul>
    </Section>
  );
}
