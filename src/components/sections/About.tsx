import React from "react";
import { ArrowUpRight, Blocks, Code2, GitBranch } from "lucide-react";
import { aboutContent } from "../../data/about";
import Link from "next/link";

const focusAreas = [
  { icon: Blocks, title: "Platform engineering", detail: "Backend systems, APIs, and multi-tenant products." },
  { icon: Code2, title: "Full-stack delivery", detail: "Interfaces, integrations, mobile, and production releases." },
  { icon: GitBranch, title: "Technical leadership", detail: "Architecture, engineering direction, and team execution." },
];

const About: React.FC = () => (
  <section id="about" className="bg-white px-4 py-16 dark:bg-zinc-900 sm:px-6 sm:py-20 md:py-28">
    <div className="mx-auto max-w-7xl">
      <div className="mb-10 max-w-3xl sm:mb-14">
        <span className="inline-flex rounded-full border border-zinc-200 bg-zinc-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">About</span>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl">{aboutContent.headline}</h2>
        <p className="mt-3 text-lg font-medium text-sky-700 dark:text-sky-400">{aboutContent.subheadline}</p>
      </div>

      <div className="grid gap-10 md:grid-cols-12 md:gap-12">
        <aside className="md:col-span-5">
          <div className="h-full rounded-2xl border border-zinc-200 bg-zinc-50 p-5 dark:border-zinc-800 dark:bg-zinc-950/60 sm:p-7">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400 sm:text-xs">Engineering practice</span>
              <span className="rounded-lg border border-zinc-200 bg-white p-2 text-sky-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-sky-400"><Code2 aria-hidden="true" className="size-5" /></span>
            </div>
            <h3 className="mt-5 text-2xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-zinc-50">Product thinking. Systems depth.</h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">Senior individual-contributor craft with an engineering leader’s view of delivery.</p>
            <ul className="mt-6 space-y-4">
              {focusAreas.map(({ icon: Icon, title, detail }) => (
                <li key={title} className="flex items-start gap-3 border-t border-zinc-200 pt-4 dark:border-zinc-800">
                  <span className="mt-0.5 rounded-lg bg-sky-100 p-2 text-sky-700 dark:bg-sky-950 dark:text-sky-300"><Icon aria-hidden="true" className="size-4" /></span>
                  <span>
                    <span className="block text-sm font-semibold text-zinc-900 dark:text-zinc-100">{title}</span>
                    <span className="mt-1 block text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-sm">{detail}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <div className="flex flex-col gap-5 text-base leading-relaxed text-zinc-700 dark:text-zinc-300 sm:text-lg md:col-span-7">
          {aboutContent.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <div className="pt-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-100">Languages &amp; technologies</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {[...aboutContent.mainTools, ...aboutContent.additionalFrameworks].map((tool) => (
                <span key={tool} className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">{tool}</span>
              ))}
            </div>
          </div>
          <Link href="/contact" className="mt-2 inline-flex min-h-11 w-fit items-center gap-2 font-semibold text-sky-700 transition hover:text-sky-900 dark:text-sky-400 dark:hover:text-sky-300">
            Let’s talk about what you’re building <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>
    </div>
  </section>
);

export default About;
