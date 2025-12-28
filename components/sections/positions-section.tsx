import { Section } from "../section";
import { positions } from "@/data/content";

export function PositionsSection() {
  return (
    <Section id="positions" title="Positions & Responsibilities">
      <div className="space-y-6">
        {positions.map((pos, idx) => (
          <div key={idx} className="bg-slate-900/60 p-5 rounded border border-slate-800">
            <h3 className="text-xl font-semibold">{pos.role}</h3>
            <p className="text-sm text-slate-400">{pos.org} • {pos.duration}</p>
            <ul className="mt-3 text-slate-300 text-sm space-y-1">
              {pos.points.map((pt, i) => (
                <li key={i}>• {pt}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
