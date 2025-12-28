import { Separator } from "@/components/ui/separator";

export function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="max-w-6xl mx-auto px-6 py-16">
      <h2 className="text-3xl font-bold mb-2">{title}</h2>
      <Separator className="mb-6 bg-slate-700" />
      {children}
    </section>
  );
}

