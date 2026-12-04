/**
 * Root Portfolio Application for Dhruv Kumar Singh.
 * Manages persisted light/dark theme state synchronized with document.documentElement
 * and composes all portfolio sections.
 */
import { useEffect, useState } from 'react';
import AboutEducationSection from './components/AboutEducationSection';
import ContactSection from './components/ContactSection';
import CredentialsResumeSection from './components/CredentialsResumeSection';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof document !== 'undefined' && document.documentElement.classList.contains('dark')) {
      return 'dark';
    }
    return 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore storage write errors
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 transition-colors duration-200 dark:bg-[#0B1120] dark:text-slate-100">
      <Navbar theme={theme} onToggleTheme={handleToggleTheme} />
      <main>
        <HeroSection />
        <AboutEducationSection />
        <SkillsSection />
        <ProjectsSection />
        <CredentialsResumeSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
