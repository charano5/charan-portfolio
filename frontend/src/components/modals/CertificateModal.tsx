import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Calendar, ExternalLink, ShieldCheck, X } from 'lucide-react';
import type { CertificationEntry } from '../../data/resume';

interface CertificateModalProps {
  certificate: CertificationEntry | null;
  onClose: () => void;
}

export function CertificateModal({ certificate, onClose }: CertificateModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!certificate) return;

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
  }, [certificate, onClose]);

  if (!certificate) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-[#050713]/85 backdrop-blur-sm"
      />

      <div className="cosmos-panel relative z-10 max-h-[92svh] w-full max-w-3xl overflow-y-auto rounded-3xl border-[#00E5FF]/30 p-5 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span
              className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-wider"
              style={{
                borderColor: `${certificate.accent}55`,
                color: certificate.accent,
              }}
            >
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              {certificate.issuedBy ?? certificate.issuer}
            </span>
            <h3
              id="certificate-modal-title"
              className="mt-3 font-display text-xl font-bold text-[#F5F7FF] sm:text-2xl"
            >
              {certificate.title}
            </h3>
            {certificate.subtitle && (
              <p className="mt-1 text-sm text-[#A5AEC8]">{certificate.subtitle}</p>
            )}
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close certificate view"
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full border border-[#A5AEC8]/25 bg-[#050713] text-[#A5AEC8] transition-colors hover:border-[#00E5FF]/60 hover:text-[#F5F7FF]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 overflow-hidden rounded-2xl border border-[#A5AEC8]/20 bg-[#050713] p-2 sm:p-3">
          <img
            src={certificate.imageSrc}
            srcSet={certificate.imageSrcSet}
            sizes="(max-width: 768px) 100vw, 720px"
            alt={certificate.imageAlt}
            width={certificate.imageWidth}
            height={certificate.imageHeight}
            className="mx-auto h-auto max-h-[60svh] w-full rounded-xl object-contain"
          />
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#A5AEC8]/15 pt-5">
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#A5AEC8]">
            {certificate.issuedDate && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A5AEC8]/20 bg-[#050713]/80 px-3 py-1 font-mono">
                <Calendar className="h-3.5 w-3.5 text-[#00E5FF]" aria-hidden="true" />
                Issued {certificate.issuedDate}
              </span>
            )}
            {certificate.certificateId && (
              <span className="rounded-full border border-[#A5AEC8]/20 bg-[#050713]/80 px-3 py-1 font-mono">
                ID: {certificate.certificateId}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {certificate.verifyUrl && (
              <a
                href={certificate.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#00E5FF]/45 bg-[#050713] px-5 py-2 text-sm font-semibold text-[#00E5FF] transition-colors hover:bg-[#00E5FF] hover:text-[#050713]"
              >
                <span>Verify Credential</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] items-center rounded-full bg-[#00E5FF] px-5 py-2 text-sm font-semibold text-[#050713] transition-opacity hover:opacity-90"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
