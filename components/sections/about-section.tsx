import { Section } from "../section";
import { aboutMe } from "@/data/content";

export function AboutSection() {
  return (
    <Section id="about" title="About Me">
      <p className="text-slate-300 leading-relaxed whitespace-pre-line">
        {aboutMe.longIntro}
      </p>
    </Section>
  );
}
