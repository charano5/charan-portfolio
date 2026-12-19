import { Suspense, lazy, useEffect, useState } from 'react';
import { AboutSection } from './components/sections/AboutSection';
import { CertificationsSection } from './components/sections/CertificationsSection';
import { ContactSection } from './components/sections/ContactSection';
import { EducationSection } from './components/sections/EducationSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { GalaxyBackdrop } from './components/layout/GalaxyBackdrop';
import { Navbar } from './components/layout/Navbar';
import { UniverseEntry } from './components/layout/UniverseEntry';
import { HeroSection } from './components/sections/HeroSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { RESUME_DATA } from './data/resume';
import { useActiveSection } from './hooks/useActiveSection';

const ResumeModal = lazy(() =>
  import('./components/modals/ResumeModal').then((mod) => ({ default: mod.ResumeModal })),
);

export function App() {
  const [activeSection, setActiveSection] = useActiveSection();
  const [resumeOpen, setResumeOpen] = useState(false);

  // Preserve & restore scroll position across desktop and mobile reloads
  useEffect(() => {
    const SCROLL_KEY = 'charan_universe_scroll_y';
    const navEntry = performance.getEntriesByType('navigation')[0] as
      | PerformanceNavigationTiming
      | undefined;

    if (navEntry?.type === 'reload') {
      try {
        const saved = Number(window.sessionStorage.getItem(SCROLL_KEY) || '0');
        if (saved > 40 && window.scrollY < 20) {
          window.requestAnimationFrame(() => {
            window.scrollTo({ top: saved, behavior: 'instant' as ScrollBehavior });
          });
        }
      } catch {
        // Ignore storage errors
      }
    }

    let saveTimer: number | undefined;
    const persistScroll = () => {
      window.clearTimeout(saveTimer);
      saveTimer = window.setTimeout(() => {
        try {
          window.sessionStorage.setItem(SCROLL_KEY, String(Math.round(window.scrollY)));
        } catch {
          // Ignore storage errors
        }
      }, 120);
    };

    const persistImmediate = () => {
      try {
        window.sessionStorage.setItem(SCROLL_KEY, String(Math.round(window.scrollY)));
      } catch {
        // Ignore storage errors
      }
    };

    window.addEventListener('scroll', persistScroll, { passive: true });
    window.addEventListener('pagehide', persistImmediate);

    return () => {
      window.clearTimeout(saveTimer);
      window.removeEventListener('scroll', persistScroll);
      window.removeEventListener('pagehide', persistImmediate);
    };
  }, []);

  // Selective GSAP choreography on desktop; ultra-lightweight IntersectionObserver on mobile/tablet
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    const revealItems = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (revealItems.length === 0) return;

    if (!isDesktop) {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add('reveal-visible');
              entry.target.classList.remove('reveal-pending');
              observer.unobserve(entry.target);
            }
          }
        },
        { rootMargin: '0px 0px -6% 0px', threshold: 0.05 },
      );

      for (const el of revealItems) {
        const rect = el.getBoundingClientRect();
        if (rect.top > window.innerHeight * 0.95) {
          el.classList.add('reveal-pending');
          observer.observe(el);
        }
      }

      return () => observer.disconnect();
    }

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    const initDesktopGsap = async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ]);

      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        for (const el of revealItems) {
          gsap.from(el, {
            y: 22,
            opacity: 0,
            duration: 0.6,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          });
        }
      });

      cleanup = () => ctx.revert();
    };

    initDesktopGsap();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050713] text-[#F5F7FF]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[#00E5FF] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#050713]"
      >
        Skip to main content
      </a>

      <UniverseEntry />
      <GalaxyBackdrop />
      <Navbar activeSection={activeSection} onNavigate={setActiveSection} />

      <main id="main-content" className="relative z-10">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <EducationSection />
        <ExperienceSection />
        <CertificationsSection />
        <ContactSection onViewResume={() => setResumeOpen(true)} />
      </main>

      <Suspense fallback={null}>
        <ResumeModal
          isOpen={resumeOpen}
          onClose={() => setResumeOpen(false)}
        />
      </Suspense>

      <footer className="relative z-10 mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-[#A5AEC8]/15 px-4 py-8 text-center text-xs text-[#A5AEC8] sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <p>
          &copy; {new Date().getFullYear()} {RESUME_DATA.identity.name}. All rights reserved.
        </p>
        <a
          href="#home"
          className="inline-flex min-h-[36px] items-center rounded-full border border-[#A5AEC8]/20 px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#A5AEC8] transition-colors hover:border-[#00E5FF]/50 hover:text-[#00E5FF]"
        >
          Back to Orbit Top
        </a>
      </footer>
    </div>
  );
}

export default App;
