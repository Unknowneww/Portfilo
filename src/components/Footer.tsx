/**
 * Minimal site footer with copyright, quick section navigation, and external profiles.
 */
import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white py-10 dark:border-slate-800/80 dark:bg-slate-950">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-[var(--font-display)] text-sm font-bold text-slate-900 dark:text-white">
            {PROFILE.name}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600 dark:text-slate-400">
          <a href="#about" className="hover:text-slate-900 dark:hover:text-white">
            About
          </a>
          <a href="#education" className="hover:text-slate-900 dark:hover:text-white">
            Education
          </a>
          <a href="#skills" className="hover:text-slate-900 dark:hover:text-white">
            Skills
          </a>
          <a href="#projects" className="hover:text-slate-900 dark:hover:text-white">
            Projects
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#4F46E5] dark:hover:text-[#14B8A6]"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#4F46E5] dark:hover:text-[#14B8A6]"
          >
            LinkedIn
          </a>
        </nav>
      </div>
    </footer>
  );
}
