import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface UniverseEntryProps {
  onComplete?: () => void;
}

const ENTRY_SEEN_KEY = 'charan_universe_entered';

function shouldSkipIntro(): boolean {
  if (typeof window === 'undefined') return true;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
  try {
    if (window.sessionStorage.getItem(ENTRY_SEEN_KEY) === '1') return true;
  } catch {
    // Ignore storage access errors in restricted modes
  }
  const navEntry = performance.getEntriesByType('navigation')[0] as
    | PerformanceNavigationTiming
    | undefined;
  if (navEntry?.type === 'reload') return true;
  if (window.location.hash && window.location.hash !== '#home') return true;
  return false;
}

export function UniverseEntry({ onComplete }: UniverseEntryProps) {
  const [phase, setPhase] = useState<'entering' | 'exiting' | 'done'>(() =>
    shouldSkipIntro() ? 'done' : 'entering',
  );

  useEffect(() => {
    if (phase === 'done') {
      try {
        window.sessionStorage.setItem(ENTRY_SEEN_KEY, '1');
      } catch {
        // Ignore storage access errors
      }
      onComplete?.();
      return;
    }

    if (phase === 'entering') {
      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape' || event.key === 'Enter' || event.key === ' ') {
          setPhase('exiting');
        }
      };
      window.addEventListener('keydown', onKeyDown);
      const exitTimer = window.setTimeout(() => setPhase('exiting'), 1450);

      return () => {
        window.removeEventListener('keydown', onKeyDown);
        window.clearTimeout(exitTimer);
      };
    }

    try {
      window.sessionStorage.setItem(ENTRY_SEEN_KEY, '1');
    } catch {
      // Ignore storage access errors
    }
    const doneTimer = window.setTimeout(() => setPhase('done'), 500);
    return () => window.clearTimeout(doneTimer);
  }, [phase, onComplete]);

  if (phase === 'done') return null;

  const isExiting = phase === 'exiting';

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Entering Charan's Universe"
      className={`fixed inset-0 z-[70] flex flex-col items-center justify-center overflow-hidden bg-[#050713] px-4 transition-all duration-500 ease-out ${
        isExiting
          ? 'pointer-events-none scale-105 opacity-0'
          : 'scale-100 opacity-100'
      }`}
    >
      {/* Ambient nebula radial portal glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(0,229,255,0.16) 0%, rgba(128,85,255,0.14) 28%, rgba(40,123,255,0.06) 48%, #050713 74%)',
        }}
      />

      {/* Portal Rings & Starburst Core */}
      <div
        aria-hidden="true"
        className="relative flex h-44 w-44 items-center justify-center sm:h-56 sm:w-56"
      >
        <svg
          viewBox="0 0 240 240"
          className="animate-orbit-slow absolute inset-0 h-full w-full"
          fill="none"
        >
          <circle
            cx="120"
            cy="120"
            r="108"
            stroke="#00E5FF"
            strokeOpacity="0.35"
            strokeWidth="1.25"
            strokeDasharray="10 8"
          />
          <circle cx="120" cy="12" r="3" fill="#00E5FF" />
          <circle cx="214" cy="174" r="2.5" fill="#8055FF" />
        </svg>

        <svg
          viewBox="0 0 240 240"
          className="animate-orbit-reverse absolute inset-4 h-[calc(100%-2rem)] w-[calc(100%-2rem)]"
          fill="none"
        >
          <circle
            cx="120"
            cy="120"
            r="90"
            stroke="#8055FF"
            strokeOpacity="0.45"
            strokeWidth="1.25"
            strokeDasharray="4 7"
          />
          <circle cx="30" cy="120" r="2.5" fill="#287BFF" />
        </svg>

        {/* Central luminous gateway orb */}
        <div className="animate-portal-core relative flex h-20 w-20 items-center justify-center rounded-full border border-[#00E5FF]/55 bg-[#0B1024] shadow-[0_0_50px_rgba(0,229,255,0.35),inset_0_0_24px_rgba(128,85,255,0.45)] sm:h-24 sm:w-24">
          <div
            className="h-10 w-10 rounded-full sm:h-12 sm:w-12"
            style={{
              background:
                'radial-gradient(circle at 35% 32%, #F5F7FF 0%, #00E5FF 36%, #287BFF 68%, #8055FF 100%)',
            }}
          />
        </div>
      </div>

      {/* Entry Typography & Progress Horizon */}
      <div className="relative z-10 mt-8 flex max-w-md flex-col items-center text-center">
        <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#00E5FF]">
          Portal Initialized
        </span>

        <p className="mt-3 font-display text-2xl font-bold tracking-tight text-[#F5F7FF] sm:text-3xl">
          Entering Charan&apos;s Universe
        </p>

        <p className="mt-1.5 text-xs tracking-wide text-[#A5AEC8] sm:text-sm">
          C P Charan Sai · Artificial Intelligence Portfolio
        </p>

        {/* GPU-composited progress horizon */}
        <div className="mt-6 h-0.5 w-52 overflow-hidden rounded-full bg-[#0B1024] sm:w-64">
          <div className="animate-portal-progress h-full w-full origin-left rounded-full bg-gradient-to-r from-[#8055FF] via-[#287BFF] to-[#00E5FF]" />
        </div>

        <button
          type="button"
          onClick={() => setPhase('exiting')}
          className="mt-6 inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#A5AEC8]/25 bg-[#0B1024]/85 px-5 py-2 text-xs font-medium text-[#A5AEC8] transition-colors hover:border-[#00E5FF]/55 hover:text-[#00E5FF]"
        >
          <span>Enter Universe</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
