import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ExternalLink, FileText, X } from 'lucide-react';
import { RESUME_DATA, publicAsset } from '../../data/resume';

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
        className="fixed inset-0 bg-[#040206]/85 backdrop-blur-sm"
      />

      {/* Full-Page Resume Viewer Dialog */}
      <div className="cosmos-panel relative z-10 flex max-h-[92svh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border-[#FFB732]/30">
        {/* Sticky Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C4B2BA]/15 bg-[#040206]/90 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#FFB732]/35 bg-[#120912]">
              <FileText className="h-4 w-4 text-[#FFB732]" aria-hidden="true" />
            </div>
            <div>
              <h3
                id="resume-modal-title"
                className="font-display text-sm font-bold text-[#FFF8F0] sm:text-base"
              >
                {RESUME_DATA.identity.name} — Resume
              </h3>
              <p className="font-mono text-[11px] text-[#C4B2BA]">
                Full Page View · Page 1 of 1
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={RESUME_DATA.identity.resumeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#FFB732]/45 bg-[#120912] px-3.5 py-1.5 text-xs font-semibold text-[#FFB732] transition-colors hover:bg-[#FFB732] hover:text-[#040206] sm:px-4"
            >
              <span>Open PDF</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close resume view"
              className="inline-flex min-h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-full border border-[#C4B2BA]/25 bg-[#120912] text-[#C4B2BA] transition-colors hover:border-[#FFB732]/60 hover:text-[#FFF8F0]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable Uncut Resume Sheet Container */}
        <div className="overflow-y-auto bg-[#040206]/75 p-3 sm:p-6">
          <div className="mx-auto max-w-3xl rounded-2xl bg-white p-2 pb-5 shadow-[0_24px_64px_rgba(0,0,0,0.65)] sm:p-4 sm:pb-8">
            <img
              src={publicAsset('images/resume/resume-page.webp')}
              srcSet={`${publicAsset('images/resume/resume-page-sm.webp')} 760w, ${publicAsset('images/resume/resume-page.webp')} 1440w`}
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
