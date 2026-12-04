import React from "react";
import { experienceData } from "../../data/experience";

const Experience: React.FC = () => (
  <section
    id="experience"
    className="bg-white px-4 py-16 dark:bg-zinc-900 sm:px-6 sm:py-20 md:py-28"
  >
    <div className="mx-auto max-w-5xl">
      <div className="mb-10 text-center sm:mb-14">
        <span className="inline-flex rounded-full border border-zinc-200 bg-zinc-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
          Experience
        </span>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl">
          Building, shipping, and leading
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
          A look at the teams and products I’ve helped move forward.
        </p>
      </div>

      <ol
        aria-label="Career history"
        className="relative ml-3 space-y-5 border-l border-zinc-200 dark:border-zinc-800 sm:ml-4 sm:space-y-7"
      >
        {experienceData.map((exp) => (
          <li key={exp.id} className="relative pl-6 sm:pl-8">
            <span
              aria-hidden="true"
              className="absolute -left-[7px] top-6 size-3.5 rounded-full border-[3px] border-sky-500 bg-white ring-4 ring-white dark:bg-zinc-900 dark:ring-zinc-900"
            />
            <article className="rounded-2xl border border-zinc-200/80 bg-zinc-50/80 p-5 shadow-sm transition-colors hover:border-sky-500/40 dark:border-zinc-800 dark:bg-zinc-950/40 sm:p-7">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-5">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="relative flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-zinc-200 bg-zinc-200 dark:border-zinc-700 dark:bg-zinc-800">
                    <span
                      aria-hidden="true"
                      className="absolute text-xs font-extrabold text-zinc-500 dark:text-zinc-400"
                    >
                      {exp.company.substring(0, 2).toUpperCase()}
                    </span>
                    {exp.logoUrl?.startsWith("/") && (
                      <img
                        src={exp.logoUrl}
                        alt={`${exp.company} logo`}
                        loading="lazy"
                        className="relative size-full bg-zinc-200 object-contain dark:bg-zinc-800"
                      />
                    )}
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate text-base font-bold text-zinc-950 dark:text-zinc-50 sm:text-lg">
                      {exp.company}
                    </h3>
                    {exp.locationStatus && (
                      <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                        {exp.locationStatus}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 pl-14 sm:justify-end sm:pl-0">
                  {exp.employmentType && (
                    <span className="rounded-full bg-sky-100 px-2.5 py-1 text-xs font-semibold text-sky-800 dark:bg-sky-950/70 dark:text-sky-300">
                      {exp.employmentType}
                    </span>
                  )}
                  <span className="rounded-full bg-zinc-200/70 px-2.5 py-1 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300 sm:text-sm">
                    {exp.duration}
                  </span>
                </div>
              </div>

              <div className="mt-4 sm:mt-5">
                <h4 className="text-lg font-extrabold leading-snug text-zinc-950 dark:text-zinc-50 sm:text-xl">
                  {exp.role}
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {exp.achievements.map((achievement, index) => (
                    <li
                      key={`${exp.id}-${index}`}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-sky-500"
                      />
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Experience;
