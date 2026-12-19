import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ExternalLink, FileText, X } from 'lucide-react';
import { RESUME_DATA } from '../../data/resume';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousFocus = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previousFocus?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-[#050713]/85 backdrop-blur-sm"
      />

      {/* Full-Page Resume Viewer Dialog */}
      <div className="cosmos-panel relative z-10 flex max-h-[92svh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border-[#00E5FF]/30">
        {/* Sticky Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#A5AEC8]/15 bg-[#050713]/90 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#00E5FF]/35 bg-[#0B1024]">
              <FileText className="h-4 w-4 text-[#00E5FF]" aria-hidden="true" />
            </div>
            <div>
              <h3
                id="resume-modal-title"
                className="font-display text-sm font-bold text-[#F5F7FF] sm:text-base"
              >
                {RESUME_DATA.identity.name} — Resume
              </h3>
              <p className="font-mono text-[11px] text-[#A5AEC8]">
                Full Page View · Page 1 of 1
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={RESUME_DATA.identity.resumeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#00E5FF]/45 bg-[#0B1024] px-3.5 py-1.5 text-xs font-semibold text-[#00E5FF] transition-colors hover:bg-[#00E5FF] hover:text-[#050713] sm:px-4"
            >
              <span>Open PDF</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close resume view"
              className="inline-flex min-h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-full border border-[#A5AEC8]/25 bg-[#0B1024] text-[#A5AEC8] transition-colors hover:border-[#00E5FF]/60 hover:text-[#F5F7FF]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable Uncut Resume Sheet Container */}
        <div className="overflow-y-auto bg-[#050713]/75 p-3 sm:p-6">
          <div className="mx-auto max-w-3xl rounded-2xl bg-white p-2 pb-5 shadow-[0_24px_64px_rgba(0,0,0,0.65)] sm:p-4 sm:pb-8">
            <img
              src="/images/resume/resume-page.webp"
              srcSet="/images/resume/resume-page-sm.webp 760w, /images/resume/resume-page.webp 1440w"
              sizes="(max-width: 640px) 100vw, 768px"
              alt="Full-page resume of C P Charan Sai"
              width={1440}
              height={2037}
              className="block h-auto w-full"
            />
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
