/**
 * Technical Skills section displaying grouped skill cards without pill clutter.
 */
import { Code2, Cpu, Database, GitBranch, Layers } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolioData';

const GROUP_ICONS: Record<string, typeof Code2> = {
  languages: Code2,
  frameworks: Layers,
  databases: Database,
  devops: GitBranch,
  concepts: Cpu,
};

export default function SkillsSection() {
  return (
    <section id="skills" className="border-b border-slate-200/80 py-16 sm:py-20 dark:border-slate-800/80">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Technical Skills
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            Core technologies and engineering foundations across AI/ML services, full-stack web applications, databases, and containerized deployment.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => {
            const Icon = GROUP_ICONS[group.id] ?? Code2;
            return (
              <article
                key={group.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-[#4F46E5] dark:bg-indigo-950/60 dark:text-[#818CF8]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                      {group.category}
                    </h3>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {group.summary}
                  </p>
                </div>

                <ul className="mt-5 divide-y divide-slate-100 border-t border-slate-100 dark:divide-slate-800 dark:border-slate-800">
                  {group.items.map((skill, idx) => (
                    <li
                      key={skill}
                      className="flex items-center justify-between py-2.5 text-sm font-medium text-slate-800 dark:text-slate-200"
                    >
                      <span>{skill}</span>
                      <span className="font-[var(--font-mono)] text-xs tabular-nums text-slate-400 dark:text-slate-500">
                        0{idx + 1}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
