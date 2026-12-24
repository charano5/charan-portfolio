import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import GargantuaCanvasScene, {
  type GargantuaPhase,
} from '../visuals/GargantuaCanvasScene';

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
  if (window.location.hash && window.location.hash !== '#home') return true;
  return false;
}

export function UniverseEntry({ onComplete }: UniverseEntryProps) {
  const [canvasFailed, setCanvasFailed] = useState(false);
  const [phase, setPhase] = useState<GargantuaPhase | 'done'>(() =>
    shouldSkipIntro() ? 'done' : 'entering',
  );

  const isActive = phase !== 'done';

  // Lock background scroll (html + body + wheel/touch/keys) until entry completes
  useEffect(() => {
    if (!isActive) return;

    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevHtmlOverscroll = html.style.overscrollBehavior;
    const prevHtmlScrollBehavior = html.style.scrollBehavior;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyOverscroll = body.style.overscrollBehavior;

    html.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    html.style.overflow = 'hidden';
    html.style.overscrollBehavior = 'none';
    body.style.overflow = 'hidden';
    body.style.overscrollBehavior = 'none';

    const preventScroll = (event: Event) => {
      event.preventDefault();
    };

    const preventScrollKeys = (event: KeyboardEvent) => {
      if (
        event.key === 'ArrowDown' ||
        event.key === 'ArrowUp' ||
        event.key === 'PageDown' ||
        event.key === 'PageUp' ||
        event.key === 'Home' ||
        event.key === 'End' ||
        event.key === ' '
      ) {
        event.preventDefault();
      }
    };

    window.addEventListener('wheel', preventScroll, { passive: false });
    window.addEventListener('touchmove', preventScroll, { passive: false });
    window.addEventListener('keydown', preventScrollKeys);

    return () => {
      window.removeEventListener('wheel', preventScroll);
      window.removeEventListener('touchmove', preventScroll);
      window.removeEventListener('keydown', preventScrollKeys);
      html.style.overflow = prevHtmlOverflow;
      html.style.overscrollBehavior = prevHtmlOverscroll;
      html.style.scrollBehavior = prevHtmlScrollBehavior;
      body.style.overflow = prevBodyOverflow;
      body.style.overscrollBehavior = prevBodyOverscroll;
    };
  }, [isActive]);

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
        if (event.key === 'Escape') {
          setPhase('exiting');
        } else if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          setPhase('bursting');
        }
      };
      window.addEventListener('keydown', onKeyDown);

      return () => {
        window.removeEventListener('keydown', onKeyDown);
      };
    }

    if (phase === 'bursting') {
      try {
        window.sessionStorage.setItem(ENTRY_SEEN_KEY, '1');
      } catch {
        // Ignore storage access errors
      }
      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') setPhase('exiting');
      };
      window.addEventListener('keydown', onKeyDown);
      const cruiseTimer = window.setTimeout(() => setPhase('cruising'), 1050);

      return () => {
        window.removeEventListener('keydown', onKeyDown);
        window.clearTimeout(cruiseTimer);
      };
    }

    if (phase === 'cruising') {
      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') setPhase('exiting');
      };
      window.addEventListener('keydown', onKeyDown);
      const exitTimer = window.setTimeout(() => setPhase('exiting'), 1350);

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
    const doneTimer = window.setTimeout(() => setPhase('done'), 650);
    return () => window.clearTimeout(doneTimer);
  }, [phase, onComplete]);

  if (phase === 'done') return null;

  const isEntering = phase === 'entering';
  const isExiting = phase === 'exiting';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Enter Charan's Universe"
      className={`fixed inset-0 z-[70] flex flex-col items-center justify-center overflow-hidden overscroll-none touch-none bg-black px-4 transition-all duration-700 ease-out ${
        isExiting
          ? 'pointer-events-none scale-[1.06] opacity-0'
          : 'scale-100 opacity-100'
      }`}
    >
      {/* Mobile + Desktop 60fps Gargantua Black Hole -> Explosion -> Universe Fly-Through */}
      {!canvasFailed ? (
        <GargantuaCanvasScene
          phase={phase}
          onInitFailed={() => setCanvasFailed(true)}
        />
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, rgba(255,183,50,0.22) 0%, rgba(209,29,83,0.16) 28%, rgba(122,32,110,0.08) 48%, #000000 74%)',
          }}
        />
      )}

      {/* Spacer window framing the black hole & accretion disk */}
      <div
        aria-hidden="true"
        className="relative z-10 h-44 w-44 sm:h-52 sm:w-52"
      />

      {/* Entry Typography & Interactive Trigger */}
      <div
        className={`relative z-10 mt-6 flex max-w-md flex-col items-center text-center transition-all duration-500 ease-out ${
          !isEntering
            ? 'pointer-events-none scale-95 opacity-0'
            : 'scale-100 opacity-100'
        }`}
      >
        <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#FFB732]">
          Event Horizon Ready
        </span>

        <p className="mt-3 font-display text-2xl font-bold tracking-tight text-[#FFF5E1] sm:text-3xl">
          Charan&apos;s AI Universe
        </p>

        <p className="mt-1.5 text-xs tracking-wide text-[#C9B8C2] sm:text-sm">
          C P Charan Sai · Artificial Intelligence Portfolio
        </p>

        {/* Subtle warm horizon divider */}
        <div
          aria-hidden="true"
          className="mt-6 h-px w-48 bg-gradient-to-r from-transparent via-[#FFB732]/60 to-transparent sm:w-60"
        />

        <button
          type="button"
          onClick={() => setPhase('bursting')}
          className="mt-6 inline-flex min-h-[46px] cursor-pointer items-center gap-2.5 rounded-full border border-[#FFB732]/60 bg-[#120912]/90 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FFF5E1] shadow-[0_0_28px_rgba(255,183,50,0.22),inset_0_0_16px_rgba(209,29,83,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FFB732] hover:bg-[#FFB732] hover:text-[#040206] hover:shadow-[0_0_36px_rgba(255,183,50,0.45)] sm:text-sm"
        >
          <span>Enter Into Universe</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Subtle Skip pill during the explosion & fly-through */}
      {!isEntering && !isExiting && (
        <button
          type="button"
          onClick={() => setPhase('exiting')}
          className="absolute bottom-6 right-6 z-20 inline-flex min-h-[36px] items-center rounded-full border border-[#FFB732]/25 bg-black/60 px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#EBDAD0]/75 backdrop-blur-sm transition-colors hover:border-[#FFB732]/65 hover:text-[#FFD166]"
        >
          Skip
        </button>
      )}
    </div>
  );
}
