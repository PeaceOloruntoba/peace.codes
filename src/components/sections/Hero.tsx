import React from "react";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { aboutContent } from "../../data/about";
import { contactInfo } from "../../data/contact";
import HeroPortraitStack from "./HeroPortraitStack";
import Link from "next/link";

const Hero: React.FC = () => (
  <section id="hero" className="relative isolate overflow-hidden bg-zinc-50 px-4 pb-16 pt-28 dark:bg-zinc-950 sm:px-6 sm:pb-20 sm:pt-32 lg:pb-28">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-60 [background:radial-gradient(ellipse_at_70%_20%,rgba(14,165,233,0.11),transparent_44%)]" />
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-[0.12] [background-image:linear-gradient(to_right,#94a3b8_1px,transparent_1px),linear-gradient(to_bottom,#94a3b8_1px,transparent_1px)] [background-size:36px_36px] [mask-image:linear-gradient(to_bottom,black,transparent_82%)]" />
    <div className="mx-auto grid max-w-7xl items-center gap-10 sm:gap-14 md:grid-cols-[minmax(0,1fr)_minmax(300px,0.8fr)] lg:gap-20">
      <div className="flex flex-col items-start">
        <p className="inline-flex items-center gap-2 rounded-full border border-sky-200/80 bg-white/80 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-sky-800 shadow-sm dark:border-sky-900 dark:bg-zinc-900/80 dark:text-sky-300 sm:text-xs">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-sky-500" />
          Senior software engineer · CTO
        </p>
        <h1 className="mt-6 max-w-3xl text-[2.65rem] font-bold leading-[1.04] tracking-[-0.055em] text-zinc-950 dark:text-zinc-50 sm:mt-7 sm:text-6xl lg:text-[4.5rem]">
          I lead teams and build the systems behind{" "}
          <span className="bg-gradient-to-r from-sky-600 to-indigo-500 bg-clip-text text-transparent dark:from-sky-400 dark:to-indigo-300">ambitious products.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-7 text-zinc-600 dark:text-zinc-300 sm:mt-7 sm:text-lg sm:leading-8">
          I’m Peace Oloruntoba, a hands-on technical leader working across product engineering and backend systems. From TypeScript platforms and APIs to multi-tenant products and mobile experiences, I shape the architecture and stay close to delivery through production.
        </p>
        <div className="mt-6 flex flex-col gap-3 text-sm text-zinc-600 dark:text-zinc-400 sm:flex-row sm:items-center sm:gap-5">
          <span className="inline-flex items-center gap-2"><MapPin aria-hidden="true" className="size-4 text-sky-500" />{aboutContent.locationStatus}</span>
          <span className="inline-flex items-center gap-2"><span aria-hidden="true" className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-50" /><span className="relative inline-flex size-2 rounded-full bg-emerald-500" /></span>Open to the right remote opportunity</span>
        </div>
        <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Link href="/work" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-zinc-950 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-zinc-950/10 transition hover:-translate-y-0.5 hover:bg-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:bg-white dark:text-zinc-950 dark:hover:bg-sky-100">
            Explore selected work <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
          <Link href="/experience" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-white/70 px-5 py-3 text-sm font-semibold text-zinc-800 transition hover:border-sky-400 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:border-zinc-700 dark:bg-zinc-900/70 dark:text-zinc-100 dark:hover:text-sky-300">
            Engineering experience <ArrowDown aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <div className="mt-7 flex items-center gap-3 text-zinc-500 dark:text-zinc-400">
          <span className="text-xs font-medium">Find me online</span>
          <a href={contactInfo.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile (opens in a new tab)" className="rounded-lg p-2 transition hover:bg-zinc-200 hover:text-sky-600 dark:hover:bg-zinc-800 dark:hover:text-sky-400"><FaLinkedin aria-hidden="true" size={19} /></a>
          <a href={contactInfo.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile (opens in a new tab)" className="rounded-lg p-2 transition hover:bg-zinc-200 hover:text-sky-600 dark:hover:bg-zinc-800 dark:hover:text-sky-400"><FaGithub aria-hidden="true" size={19} /></a>
        </div>
        <ul className="mt-8 flex flex-wrap gap-2" aria-label="Engineering focus">
          {["TypeScript", "Platform engineering", "Team leadership"].map((item) => (
            <li key={item} className="rounded-full border border-zinc-200/80 bg-white/60 px-3 py-1.5 font-mono text-[10px] font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-400 sm:text-xs">{item}</li>
          ))}
        </ul>
      </div>
      <div className="relative mx-auto w-full max-w-sm md:max-w-none">
        <HeroPortraitStack />
        <div className="pointer-events-none absolute -left-2 bottom-10 hidden rounded-xl border border-zinc-200/80 bg-white/90 px-4 py-3 shadow-lg backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/90 sm:block md:-left-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">Engineering mindset</p>
          <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">Design · Build · Deliver</p>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
