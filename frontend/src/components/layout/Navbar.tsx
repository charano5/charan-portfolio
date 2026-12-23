import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, type SectionId } from '../../data/resume';

interface NavbarProps {
  activeSection: SectionId;
  onNavigate: (id: SectionId) => void;
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleSelectSection = (id: SectionId) => {
    setMobileOpen(false);
    onNavigate(id);
    window.history.replaceState(null, '', id === 'home' ? window.location.pathname : `#${id}`);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-[#C4B2BA]/15 bg-[#040206]/85 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8"
      >
        {/* Brand emblem */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleSelectSection('home');
          }}
          className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-lg pr-2 focus-visible:outline-none"
        >
          <span
            aria-hidden="true"
            className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#FFB732]/40 bg-[#120912] shadow-[0_0_16px_rgba(255,183,50,0.22)] transition-transform duration-300 group-hover:scale-105"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-[#D11D53] via-[#F2541B] to-[#FFB732]" />
            <span className="absolute inset-1 rounded-full border border-[#D11D53]/40" />
          </span>
          <span className="font-display text-sm font-semibold tracking-wider text-[#FFF8F0] sm:text-base">
            CHARAN SAI
          </span>
        </a>

        {/* Desktop & Tablet Horizontal Navigation */}
        <ul className="hidden items-center gap-1 md:flex lg:gap-1.5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelectSection(item.id);
                  }}
                  className={`relative inline-flex min-h-[40px] items-center rounded-full px-2.5 py-1.5 text-xs font-medium tracking-wide transition-colors lg:px-3.5 lg:text-sm ${
                    isActive
                      ? 'bg-[#120912] text-[#FFB732] shadow-[inset_0_0_0_1px_rgba(255,183,50,0.42),0_0_18px_rgba(255,183,50,0.16)]'
                      : 'text-[#C4B2BA] hover:bg-[#120912]/70 hover:text-[#FFF8F0]'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Mobile Hamburger Button */}
        <button
          ref={menuButtonRef}
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[#C4B2BA]/20 bg-[#120912]/80 text-[#FFF8F0] transition-colors hover:border-[#FFB732]/50 md:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5 text-[#FFB732]" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#C4B2BA]/15 bg-[#040206]/95 px-4 pb-6 pt-3 backdrop-blur-md md:hidden"
        >
          <ul className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      handleSelectSection(item.id);
                    }}
                    className={`flex min-h-[46px] items-center justify-between rounded-xl px-4 text-sm font-medium transition-colors ${
                      isActive
                        ? 'border border-[#FFB732]/40 bg-[#120912] text-[#FFB732]'
                        : 'text-[#C4B2BA] hover:bg-[#120912]/70 hover:text-[#FFF8F0]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full bg-[#FFB732] shadow-[0_0_8px_#FFB732]"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
