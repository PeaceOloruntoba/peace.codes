import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { projectsData } from "../../data/projects";
import Link from "next/link";

const Projects: React.FC<{ limit?: number }> = ({ limit }) => {
  const projects = limit ? projectsData.slice(0, limit) : projectsData;
  return (
    <section
      id="work"
      className="py-20 md:py-28 px-6 bg-zinc-50 dark:bg-zinc-950"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center mb-5">
          <span className="px-4 py-1.5 rounded-full bg-zinc-200/60 dark:bg-zinc-800 text-xs font-semibold tracking-wider text-zinc-800 dark:text-zinc-300 uppercase border border-zinc-300/40 dark:border-zinc-700">
            Work
          </span>
        </div>

        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
            Selected projects
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg text-zinc-600 dark:text-zinc-400">
            Product, platform, and web experiences built for real teams and users.
          </p>
        </div>

        <div className="flex flex-col gap-8 md:gap-12">
          {projects.map((project, index) => {
            const isEven = index % 2 === 0;

            return (
              <div
                key={project.id}
                className={`flex flex-col ${isEven ? "md:flex-row" : "md:flex-row-reverse"} gap-0 items-stretch rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300`}
              >
                {/* Left Side: Dynamic Showcase Mockup Area */}
                <div className="md:w-1/2 min-h-[240px] sm:min-h-[340px] bg-zinc-100 dark:bg-zinc-800/50 border-b md:border-b-0 md:border-r border-zinc-200/80 dark:border-zinc-800 flex items-center justify-center p-5 sm:p-8 relative group overflow-hidden">
                  {/* Subtle dark layout pattern layer matching screenshots */}
                  <div className="absolute inset-0 opacity-5 bg-[size:16px_16px] bg-[image:linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] dark:bg-[image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)]"></div>

                  {project.imageUrl ? (
                    <img src={project.imageUrl} alt={`${project.title} project preview`} loading="lazy" className="relative max-h-[280px] w-full max-w-[440px] rounded-xl object-cover shadow-xl transition-transform duration-300 group-hover:scale-[1.02]" />
                  ) : (
                    <div aria-label={`${project.title} preview`} className="relative flex h-[220px] w-full max-w-[440px] items-center justify-center rounded-xl border border-zinc-300/30 bg-zinc-200 font-mono text-4xl font-black tracking-wider text-zinc-400 shadow-xl transition-transform duration-300 group-hover:scale-[1.02] dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-600">
                      {project.imageFallback}
                    </div>
                  )}
                </div>

                {/* Right Side: Structured Specifications & Project Links */}
                <div className="md:w-1/2 p-6 sm:p-8 md:p-10 flex flex-col justify-center">
                  {project.category && (
                    <span className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-sky-700 dark:text-sky-400">
                      {project.category}
                    </span>
                  )}
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 mb-3">
                    {project.title}
                  </h3>

                  <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed font-normal mb-5">
                    {project.description}
                  </p>

                  {/* Tech Stack Badge Arrays */}
                  {!!project.techStack?.length && <div className="flex flex-wrap gap-2 mb-6">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-200/50 dark:border-zinc-700/50 text-xs font-semibold text-zinc-700 dark:text-zinc-300 shadow-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>}

                  {/* CTA Redirection Links */}
                  <div className="flex items-center gap-5 mt-auto pt-2 text-zinc-500 dark:text-zinc-400">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-bold text-zinc-900 dark:text-zinc-50 hover:text-sky-500 dark:hover:text-sky-400 transition-colors"
                    >
                      <ExternalLink size={18} />
                      <span>Live Preview</span>
                    </a>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-bold hover:text-sky-500 dark:hover:text-sky-400 transition-colors"
                      >
                        <FaGithub aria-hidden="true" className="size-4" />
                        <span>Source Code</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        {limit && (
          <div className="mt-10 text-center">
            <Link href="/work" className="font-semibold text-sky-700 hover:text-sky-900 dark:text-sky-400 dark:hover:text-sky-300">View all projects →</Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
