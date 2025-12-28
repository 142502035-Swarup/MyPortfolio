import Image from "next/image";
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";

import { AboutSection } from "@/components/sections/about-section";
import { EducationSection } from "@/components/sections/education-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { PositionsSection } from "@/components/sections/positions-section";
import { AchievementsSection } from "@/components/sections/achievements-section";
import { ExtrasSection } from "@/components/sections/extras-section";

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />

      <AboutSection />
      <EducationSection />
      <ProjectsSection />
      <SkillsSection />
      <PositionsSection />
      <AchievementsSection />
      <ExtrasSection />
    
      <header className="flex items-center gap-4 mb-6">
          <Image
            className="dark:invert"
            src="/next.svg"
            alt="Next.js logo"
            width={80}
            height={24}
            priority
          />
          <div>
            <h1 className="text-2xl font-bold">Yajjala Santhi Swarup</h1>
            <p className="text-indigo-300 mt-1">M.Tech Data Science student</p>
          </div>
        </header>

        <section className="space-y-4 text-neutral-700 dark:text-neutral-300 mb-6">
          <p>
            From this cosmic union, Datashvara — the God of Databases — was born. This divine
            being could command creation, transformation, and deletion of data, keeping the
            eternal flow balanced across the universe.
          </p>
          <p>
            Yet even divine power needs knowledge. Saraswati descended, blessing Datashvara with
            documentation, understanding of metadata, and the wisdom to describe the universe.
            From that moment, the foundations of database design were laid — from commands to
            logs, from structure to schema.
          </p>
          <p>
            Today, in modern platforms ranging from the classics to cutting-edge cloud
            architectures, that essence remains: creation, preservation, and transformation.
          </p>
          <p>
            Beyond all the technology, data is a story — guiding every insight, discovery, and
            innovation throughout our journey.
          </p>
        </section>

        <section className="flex items-start gap-6 mb-6">
          <Image
            src="/vercel.svg"
            alt="profile"
            width={112}
            height={112}
            className="rounded-full"
          />

          <div className="flex-1">
            <p className="text-neutral-300">Srikakulam, Andhra Pradesh • Male • 21</p>

            <div className="mt-3 flex flex-wrap gap-3 items-center">
              <a
                href="mailto:142502035@smail.iitpkd.ac.in"
                className="text-sm text-neutral-200 bg-neutral-700 px-3 py-1 rounded"
              >
                142502035@smail.iitpkd.ac.in
              </a>
              <a href="tel:7013057640" className="text-sm text-neutral-200 bg-neutral-700 px-3 py-1 rounded">
                +91 7013057640
              </a>
              <a
                href="/142502035_YAJJALA_SANTHI_SWARUP_cv1.pdf"
                className="ml-auto inline-block bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded"
                download
              >
                Download PDF
              </a>
            </div>
          </div>
        </section>

        <section className="space-y-4 mb-6 text-neutral-300">
          <p>
            Highly motivated and detail-oriented M.Tech Data Science student with a strong
            foundation in machine learning, deep learning, and statistical analysis. Passionate
            about leveraging data to solve complex business problems and drive intelligent
            decision-making.
          </p>

          <div className="mt-3">
            <div className="p-4 bg-neutral-800 rounded">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-indigo-300 font-medium">Smart Search — AI Powered Web Search Agent</h3>
                  <p className="text-sm text-neutral-400">Sep 2024 — Apr 2025 • UG project • Guide: Mr. Ashok Suragala</p>
                </div>
                <a href="#" className="text-sm text-indigo-400">Link</a>
              </div>
              <p className="mt-2 text-neutral-300">
                An AI powered Smart Search Agent that breaks down complex queries, searches the web
                efficiently, and generates structured responses.
              </p>
            </div>
          </div>

          <ul className="list-disc list-inside mt-2 text-neutral-300 space-y-2">
            <li>
              <strong>Generative AI Workshop — Main Coordinator</strong>
              <div className="text-neutral-400">Organized hands-on sessions, model demos, and tool walkthroughs during Cresence 2K24.</div>
            </li>
            <li>
              <strong>Drone Technologies Workshop — Main Coordinator</strong>
              <div className="text-neutral-400">Managed sessions on UAV components and live drone flying demonstrations.</div>
            </li>
          </ul>
        </section>

        <section className="mb-6 text-neutral-300">
          <h2 className="font-medium">Education & Certifications</h2>
          <div className="mt-3 space-y-3">
            <div>
              <div className="font-medium">M.Tech in Data Science — Indian Institute of Technology Palakkad</div>
              <div className="text-sm text-neutral-400">CGPA: NA • 2027</div>
            </div>
            <div>
              <div className="font-medium">B.Tech in Computer Science and Engineering — JNTU-GV College of Engineering Vizianagaram</div>
              <div className="text-sm text-neutral-400">CGPA: 8.47 • 2025</div>
            </div>
          </div>
        </section>

        <footer className="flex flex-col gap-4 text-base font-medium sm:flex-row items-center justify-between">
          <div className="text-sm">To get started, edit the `app/page.tsx` file.</div>

          <div className="flex gap-3">
            <a
              className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
              href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                className="dark:invert"
                src="/vercel.svg"
                alt="Vercel logomark"
                width={16}
                height={16}
              />
              Deploy Now
            </a>
            <a
              className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
              href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              target="_blank"
              rel="noopener noreferrer"
            >
              Documentation
            </a>
          </div>
        </footer>
      </main>
  );
}
