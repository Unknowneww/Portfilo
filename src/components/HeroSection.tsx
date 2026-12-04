/**
 * Split-screen Hero section with clear typographic hierarchy, primary actions,
 * bespoke workspace visual, and full-width architectural summary strip.
 */
import { ArrowRight, Download, MapPin } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../data/portfolioData';

export default function HeroSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="home"
      className="border-b border-slate-200/80 py-14 sm:py-20 lg:py-24 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Primary Introduction & Actions */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-slate-600 dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5 text-[#0F766E] dark:text-[#14B8A6]">
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                {PROFILE.location}
              </span>
              <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">
                ·
              </span>
              <span>B.Tech CSE (AI &amp; ML), REVA University</span>
            </div>

            <h1 className="mt-4 max-w-2xl text-balance text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08] dark:text-white">
              {PROFILE.name}
            </h1>

            <p className="mt-3 text-xl font-semibold tracking-tight text-[#4F46E5] sm:text-2xl dark:text-[#818CF8]">
              {PROFILE.title}
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {PROFILE.tagline}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-[#4F46E5] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#4338CA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]"
              >
                View Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.resumePath}
                download="Dhruv_Kumar_Singh_Resume.pdf"
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:border-[#4F46E5] hover:text-[#4F46E5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-[#14B8A6] dark:hover:text-[#14B8A6]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </a>
            </div>
          </div>

          {/* Right Column: Editorial Engineering Visual */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 sm:min-h-[340px] dark:border-slate-800 dark:bg-slate-900">
              {!imageError ? (
                <img
                  src={PROFILE.heroImage}
                  alt={PROFILE.heroImageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full min-h-[280px] flex-col justify-between bg-gradient-to-br from-indigo-50 via-slate-100 to-teal-50 p-6 dark:from-slate-900 dark:via-indigo-950/40 dark:to-teal-950/30">
                  <span className="font-[var(--font-mono)] text-xs text-slate-500 dark:text-slate-400">
                    Python · FastAPI · React.js · Next.js
                  </span>
                  <div>
                    <p className="font-[var(--font-display)] text-xl font-bold text-slate-900 dark:text-white">
                      AI Systems &amp; Full Stack Architecture
                    </p>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                      RESTful APIs, NLP pipelines, and containerized web platforms.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width Key Facts Strip Below Hero Split */}
        <div className="mt-12 grid grid-cols-1 gap-4 border-t border-slate-200/80 pt-8 sm:grid-cols-2 lg:grid-cols-4 dark:border-slate-800/80">
          <div className="rounded-xl border border-slate-200 bg-white px-5 py-4 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Current Program</p>
            <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
              B.Tech CSE (AI &amp; ML) · 2026–2029
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white px-5 py-4 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Previous Diploma</p>
            <p className="mt-1 font-[var(--font-mono)] text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-100">
              8.4 / 10 CGPA
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white px-5 py-4 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Core Stack</p>
            <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
              Python · React.js · Next.js · FastAPI
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white px-5 py-4 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Availability</p>
            <p className="mt-1 text-sm font-semibold text-[#0F766E] dark:text-[#14B8A6]">
              Open to AI/ML &amp; Full Stack Internships
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
