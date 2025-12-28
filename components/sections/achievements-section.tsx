import { Section } from "../section";
import { achievements } from "@/data/content";

export function AchievementsSection() {
  return (
    <Section id="achievements" title="Achievements">
      <ul className="text-slate-300 space-y-2 text-lg">
        {achievements.map((a, idx) => (
          <li key={idx}>🏆 {a}</li>
        ))}
      </ul>
    </Section>
  );
}
