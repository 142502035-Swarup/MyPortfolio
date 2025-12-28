import { Section } from "../section";
import { projects } from "@/data/content";
import Link from "next/link";

export function ProjectsSection() {
  return (
    <Section id="projects" title="Projects">
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p, idx) => (
          <div key={idx} className="bg-slate-900/60 p-5 rounded-lg border border-slate-800">
            <h3 className="text-xl font-semibold">{p.title}</h3>
            <p className="text-slate-300 text-sm mt-2">{p.description}</p>
            <div className="flex flex-wrap gap-2 mt-3">
              {p.tags.map((tag, i) => (
                <span key={i} className="text-xs bg-emerald-400/10 text-emerald-400 px-2 py-1 rounded">
                  {tag}
                </span>
              ))}
            </div>
            {p.link && (
              <Link href={p.link} className="text-emerald-400 text-sm mt-3 inline-block">
                View Project →
              </Link>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}
