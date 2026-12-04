/**
 * Certifications & Achievements and Resume Download sections.
 */
import { Award, Download, FileText } from 'lucide-react';
import { CREDENTIALS, PROFILE } from '../data/portfolioData';

export default function CredentialsResumeSection() {
  return (
    <>
      {/* Certifications and Achievements Section */}
      <section
        id="achievements"
        className="border-b border-slate-200/80 py-16 sm:py-20 dark:border-slate-800/80"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Certifications &amp; Achievements
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              Verified technical training, university club engagement, and competitive hackathon experience.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {CREDENTIALS.map((item) => (
              <article
                key={item.index}
                className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-[#0F766E] dark:bg-teal-950/60 dark:text-[#14B8A6]">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <span className="font-[var(--font-mono)] tabular-nums">{item.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.type}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#4F46E5] dark:text-[#818CF8]">{item.organization}</span>
                  </div>

                  <h3 className="mt-1.5 text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Resume Section */}
      <section id="resume" className="border-b border-slate-200/80 py-16 sm:py-20 dark:border-slate-800/80">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 lg:flex-row lg:items-center dark:border-slate-800 dark:bg-slate-900">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5 text-sm font-medium text-[#0F766E] dark:text-[#14B8A6]">
                <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Curriculum Vitae · PDF Format</span>
              </div>

              <h2 className="mt-2 text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                Resume
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                Download a complete copy covering my B.Tech CSE (AI &amp; ML) coursework at REVA University, Diploma foundation (8.4 / 10 CGPA), full-stack and AI projects, and certifications.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <a
                href={PROFILE.resumePath}
                download="Dhruv_Kumar_Singh_Resume.pdf"
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-[#4F46E5] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#4338CA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]"
              >
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                Download Resume
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
