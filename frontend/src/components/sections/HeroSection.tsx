import { ArrowDown, ChevronDown } from 'lucide-react';
import { RESUME_DATA } from '../../data/resume';
import { PlanetHeroVisual } from '../visuals/PlanetHeroVisual';

export function HeroSection() {
  const handleExploreClick = () => {
    const aboutEl = document.getElementById('about');
    if (aboutEl) {
      aboutEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      aria-label="Home"
      className="relative flex min-h-[100svh] flex-col justify-center px-4 pb-6 pt-16 sm:px-6 sm:pb-12 sm:pt-24 lg:px-8 lg:pt-28"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-4 sm:gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Identity & Hero Actions */}
        <div className="order-2 flex flex-col items-center text-center lg:order-1 lg:col-span-7 lg:items-start lg:text-left">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D11D53]/35 bg-[#120912]/85 px-4 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#FFB732]">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[#FFB732] shadow-[0_0_8px_#FFB732]"
            />
            AI Engineering Universe
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-[#FFF8F0] sm:text-5xl md:text-6xl lg:text-[4rem] lg:leading-[1.06]">
            {RESUME_DATA.identity.headingName}
          </h1>

          <p className="mt-4 bg-gradient-to-r from-[#FFB732] via-[#F2541B] to-[#D11D53] bg-clip-text font-display text-base font-semibold tracking-wide text-transparent sm:text-xl">
            {RESUME_DATA.identity.subtitle}
          </p>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#C4B2BA] sm:text-base sm:leading-relaxed">
            {RESUME_DATA.identity.heroIntroduction}
          </p>

          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
            <button
              type="button"
              onClick={handleExploreClick}
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-[#FFB732] px-6 py-3 text-sm font-semibold text-[#040206] shadow-[0_0_26px_rgba(255,183,50,0.3)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#FFCA5C]"
            >
              <span>Explore My Universe</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Glowing Futuristic Planet */}
        <div className="order-1 lg:order-2 lg:col-span-5">
          <PlanetHeroVisual />
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <div className="mt-5 flex justify-center sm:mt-8 lg:mt-6">
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            handleExploreClick();
          }}
          aria-label="Scroll to About section"
          className="group inline-flex flex-col items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium tracking-widest text-[#C4B2BA] transition-colors hover:text-[#FFB732]"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.22em]">
            Scroll
          </span>
          <ChevronDown
            className="animate-float-gentle h-4 w-4 text-[#FFB732] transition-transform group-hover:translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </div>
    </section>
  );
}
