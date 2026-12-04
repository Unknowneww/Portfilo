/**
 * Projects section featuring interactive category filtering, flagship AI & Full Stack
 * cards with editorial photography, compact localStorage utility cards, and a Live Preview Modal.
 */
import { ExternalLink, FolderGit2, Play } from 'lucide-react';
import { useState } from 'react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import ProjectPreviewModal from './ProjectPreviewModal';

type FilterCategory = 'all' | 'ai-fullstack' | 'utility';

function ProjectCardImage({ project }: { project: ProjectItem }) {
  const [hasError, setHasError] = useState(false);

  if (!project.image || hasError) {
    return (
      <div className="flex aspect-video w-full flex-col justify-between rounded-xl border border-slate-200 bg-gradient-to-br from-slate-100 via-indigo-50/60 to-teal-50/50 p-5 dark:border-slate-800 dark:from-slate-800/80 dark:via-indigo-950/30 dark:to-teal-950/20">
        <span className="font-[var(--font-mono)] text-xs text-slate-500 dark:text-slate-400">
          {project.techStack.slice(0, 3).join(' · ')}
        </span>
        <p className="font-[var(--font-display)] text-base font-bold text-slate-800 dark:text-slate-100">
          {project.title}
        </p>
      </div>
    );
  }

  return (
    <div className="aspect-video w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-950">
      <img
        src={project.image}
        alt={project.imageAlt ?? project.title}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
      />
    </div>
  );
}

export default function ProjectsSection() {
  const [filter, setFilter] = useState<FilterCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleProjects = PROJECTS.filter((project) => {
    if (filter === 'all') return true;
    return project.category === filter;
  });

  const flagshipProjects = visibleProjects.filter((p) => p.featured);
  const utilityProjects = visibleProjects.filter((p) => !p.featured);

  return (
    <section id="projects" className="border-b border-slate-200/80 py-16 sm:py-20 dark:border-slate-800/80">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Projects
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              Full-stack AI platforms, RESTful code analysis engines, billing workflows, and client-side productivity utilities.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="inline-flex w-fit shrink-0 items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900"
          >
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'ai-fullstack', label: 'AI & Full Stack' },
                { id: 'utility', label: 'Web Utilities' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`shrink-0 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-150 ${
                  filter === tab.id
                    ? 'bg-[#4F46E5] text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Flagship Projects Grid */}
        {flagshipProjects.length > 0 && (
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {flagshipProjects.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition-colors duration-150 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
              >
                <div>
                  <ProjectCardImage project={project} />

                  <p className="mt-4 font-[var(--font-mono)] text-xs leading-relaxed text-[#0F766E] dark:text-[#14B8A6]">
                    {project.techStack.join(' · ')}
                  </p>

                  <h3 className="mt-2 text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:border-[#4F46E5] hover:text-[#4F46E5] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-[#14B8A6] dark:hover:text-[#14B8A6]"
                  >
                    <FolderGit2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    GitHub
                  </a>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#4F46E5] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#4338CA]"
                  >
                    <Play className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    Live
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Smaller Utility Project Cards (SpendWise & TaskNest) */}
        {utilityProjects.length > 0 && (
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {utilityProjects.map((project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-[var(--font-mono)] text-xs text-[#0F766E] dark:text-[#14B8A6]">
                      {project.techStack.join(' · ')}
                    </span>
                    <span className="text-xs font-medium text-slate-400 dark:text-slate-500">
                      Browser App
                    </span>
                  </div>

                  <h3 className="mt-2 text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:border-[#4F46E5] hover:text-[#4F46E5] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-[#14B8A6] dark:hover:text-[#14B8A6]"
                  >
                    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                    GitHub
                  </a>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex min-h-[40px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#4F46E5] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#4338CA]"
                  >
                    <Play className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    Live
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Interactive Project Architecture & Sandbox Modal */}
      <ProjectPreviewModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
