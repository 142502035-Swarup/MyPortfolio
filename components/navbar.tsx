
"use client";

import { Button } from "@/components/ui/button";

const sections = [
  "home",
  "about",
  "education",
  "projects",
  "skills",
  "positions",
  "achievements",
  "extras",
  "contact",
];

export function Navbar() {
  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed top-0 w-full z-40 bg-slate-950/70 backdrop-blur border-b border-slate-800">
      <nav className="max-w-6xl mx-auto flex justify-between items-center p-4">
        <h1 className="text-xl font-bold">Vikram<span className="text-emerald-400">.</span></h1>

        <div className="hidden md:flex gap-2">
          {sections.map((s) => (
            <Button
              key={s}
              variant="ghost"
              size="sm"
              onClick={() => handleScroll(s)}
              className="text-xs"
            >
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </Button>
          ))}
        </div>
      </nav>
    </header>
  );
}
