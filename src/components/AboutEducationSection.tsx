/**
 * About & Education sections highlighting Dhruv's REVA University B.Tech CSE (AI & ML)
 * degree (2026-2029) alongside his previous Diploma degree (CGPA 8.4 / 10).
 */
import { GraduationCap } from 'lucide-react';
import { EDUCATION_TIMELINE, PROFILE } from '../data/portfolioData';

export default function AboutEducationSection() {
  return (
    <>
      {/* About Section */}
      <section id="about" className="border-b border-slate-200/80 py-16 sm:py-20 dark:border-slate-800/80">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 className="text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                About Me
              </h2>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                Engineering practical AI &amp; full-stack software from Bangalore, Karnataka.
              </p>
            </div>

            <div className="space-y-4 lg:col-span-8">
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="max-w-3xl text-base leading-relaxed text-slate-700 dark:text-slate-300"
                >
                  {paragraph}
                </p>
              ))}

              <div className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Focus Area</p>
                  <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                    AI/ML &amp; NLP Applications
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Backend Craft</p>
                  <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                    FastAPI &amp; RESTful Architecture
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Frontend Craft</p>
                  <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                    React.js &amp; Next.js Interfaces
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Timeline Section */}
      <section id="education" className="border-b border-slate-200/80 py-16 sm:py-20 dark:border-slate-800/80">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 className="text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                Education
              </h2>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                Academic progression from Diploma in Computer Science to B.Tech CSE (AI &amp; ML).
              </p>
            </div>

            <div className="space-y-6 lg:col-span-8">
              {EDUCATION_TIMELINE.map((edu, index) => (
                <article
                  key={edu.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-[#4F46E5] dark:bg-indigo-950/60 dark:text-[#818CF8]">
                        <GraduationCap className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                          <span className="font-[var(--font-mono)] tabular-nums">
                            0{index + 1}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#0F766E] dark:text-[#14B8A6]">{edu.status}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-[var(--font-mono)] tabular-nums">{edu.duration}</span>
                        </div>
                        <h3 className="mt-1.5 text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                          {edu.degree}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                          {edu.institution} · {edu.location}
                        </p>
                      </div>
                    </div>

                    <div className="font-[var(--font-mono)] text-sm font-medium tabular-nums text-[#4F46E5] dark:text-[#818CF8]">
                      {edu.gradeLabel}
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-300">
                    {edu.highlights.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-400 dark:bg-slate-500"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
