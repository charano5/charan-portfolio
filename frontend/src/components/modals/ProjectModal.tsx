import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { CheckCircle2, Cpu, ExternalLink, Layers, Lightbulb, X } from 'lucide-react';
import type { ProjectEntry } from '../../data/resume';

interface ProjectModalProps {
  project: ProjectEntry | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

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
  }, [project, onClose]);

  if (!project) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-[#040206]/85 backdrop-blur-sm"
      />

      {/* Modal Panel */}
      <div className="cosmos-panel relative z-10 max-h-[90svh] w-full max-w-3xl overflow-y-auto rounded-3xl border-[#FFB732]/30 p-5 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-wider"
                style={{
                  borderColor: `${project.planetAccent}55`,
                  color: project.planetAccent,
                }}
              >
                Project Planet
              </span>
              <span className="font-mono text-xs text-[#C4B2BA]">
                {project.roleScope}
              </span>
            </div>
            <h3
              id="project-modal-title"
              className="mt-3 font-display text-2xl font-bold text-[#FFF8F0] sm:text-3xl"
            >
              {project.title}
            </h3>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full border border-[#C4B2BA]/25 bg-[#040206] text-[#C4B2BA] transition-colors hover:border-[#FFB732]/60 hover:text-[#FFF8F0]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 overflow-hidden rounded-2xl border border-[#C4B2BA]/15 bg-[#040206]">
          <img
            src={project.imageSrc}
            srcSet={project.imageSrcSet}
            sizes="(max-width: 768px) 100vw, 720px"
            alt={project.imageAlt}
            width={800}
            height={450}
            className="aspect-video w-full object-cover"
          />
        </div>

        {/* Overview & Problem Solved */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#C4B2BA]/15 bg-[#040206]/75 p-4 sm:p-5">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#FFB732]">
              Project Overview
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[#FFF8F0]/95">
              {project.resumeDetail}
            </p>
          </div>

          <div className="rounded-2xl border border-[#C4B2BA]/15 bg-[#040206]/75 p-4 sm:p-5">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#D11D53]">
              Problem &amp; Purpose
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[#C4B2BA]">
              {project.problemSolved}
            </p>
          </div>
        </div>

        {/* System Workflow / Architecture */}
        <div className="mt-6">
          <h4 className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#FFB732]">
            <Layers className="h-4 w-4" aria-hidden="true" />
            <span>How It Works — System Workflow</span>
          </h4>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {project.architectureSteps.map((step) => (
              <div
                key={step.phase}
                className="rounded-2xl border border-[#C4B2BA]/15 bg-[#040206]/80 p-4"
              >
                <p
                  className="font-mono text-[10px] font-semibold uppercase tracking-wider"
                  style={{ color: project.planetAccent }}
                >
                  {step.phase}
                </p>
                <h5 className="mt-1.5 font-display text-sm font-semibold text-[#FFF8F0]">
                  {step.title}
                </h5>
                <p className="mt-1.5 text-xs leading-relaxed text-[#C4B2BA]">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Technology Stack Breakdown */}
        <div className="mt-6">
          <h4 className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#C4B2BA]">
            <Cpu className="h-4 w-4 text-[#D11D53]" aria-hidden="true" />
            <span>Technology Stack Breakdown</span>
          </h4>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {project.techBreakdown.map((item) => (
              <div
                key={item.name}
                className="rounded-2xl border border-[#D11D53]/25 bg-[#040206]/75 p-4"
              >
                <span className="inline-block rounded-full border border-[#FFB732]/35 bg-[#120912] px-3 py-0.5 font-mono text-[11px] font-semibold text-[#FFB732]">
                  {item.name}
                </span>
                <p className="mt-2 text-xs leading-relaxed text-[#C4B2BA] sm:text-sm">
                  {item.usage}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Key Highlights & Learning */}
        <div className="mt-6 rounded-2xl border border-[#FFB732]/20 bg-[#040206]/80 p-4 sm:p-5">
          <h4 className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#FFB732]">
            <Lightbulb className="h-4 w-4" aria-hidden="true" />
            <span>Key Highlights &amp; Learning</span>
          </h4>
          <ul className="mt-3 space-y-2">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-xs leading-relaxed text-[#FFF8F0]/90 sm:text-sm"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#FFB732]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 border-t border-[#C4B2BA]/15 pt-3 text-xs leading-relaxed text-[#C4B2BA] sm:text-sm">
            <strong className="text-[#FFF8F0]">Takeaway: </strong>
            {project.keyLearning}
          </p>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-[#C4B2BA]/15 pt-5">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#FFB732]/50 bg-[#040206] px-5 py-2 text-sm font-semibold text-[#FFB732] transition-colors hover:bg-[#FFB732] hover:text-[#040206]"
            >
              <span>View on GitHub</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center rounded-full bg-[#FFB732] px-5 py-2 text-sm font-semibold text-[#040206] transition-opacity hover:opacity-90"
          >
            Close Details
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
