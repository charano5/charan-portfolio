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
        className="fixed inset-0 bg-[#050713]/85 backdrop-blur-sm"
      />

      {/* Modal Panel */}
      <div className="cosmos-panel relative z-10 max-h-[90svh] w-full max-w-3xl overflow-y-auto rounded-3xl border-[#00E5FF]/30 p-5 sm:p-8">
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
              <span className="font-mono text-xs text-[#A5AEC8]">
                {project.roleScope}
              </span>
            </div>
            <h3
              id="project-modal-title"
              className="mt-3 font-display text-2xl font-bold text-[#F5F7FF] sm:text-3xl"
            >
              {project.title}
            </h3>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full border border-[#A5AEC8]/25 bg-[#050713] text-[#A5AEC8] transition-colors hover:border-[#00E5FF]/60 hover:text-[#F5F7FF]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 overflow-hidden rounded-2xl border border-[#A5AEC8]/15 bg-[#050713]">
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
          <div className="rounded-2xl border border-[#A5AEC8]/15 bg-[#050713]/75 p-4 sm:p-5">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#00E5FF]">
              Project Overview
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[#F5F7FF]/95">
              {project.resumeDetail}
            </p>
          </div>

          <div className="rounded-2xl border border-[#A5AEC8]/15 bg-[#050713]/75 p-4 sm:p-5">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#8055FF]">
              Problem &amp; Purpose
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[#A5AEC8]">
              {project.problemSolved}
            </p>
          </div>
        </div>

        {/* System Workflow / Architecture */}
        <div className="mt-6">
          <h4 className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#00E5FF]">
            <Layers className="h-4 w-4" aria-hidden="true" />
            <span>How It Works — System Workflow</span>
          </h4>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {project.architectureSteps.map((step) => (
              <div
                key={step.phase}
                className="rounded-2xl border border-[#A5AEC8]/15 bg-[#050713]/80 p-4"
              >
                <p
                  className="font-mono text-[10px] font-semibold uppercase tracking-wider"
                  style={{ color: project.planetAccent }}
                >
                  {step.phase}
                </p>
                <h5 className="mt-1.5 font-display text-sm font-semibold text-[#F5F7FF]">
                  {step.title}
                </h5>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A5AEC8]">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Technology Stack Breakdown */}
        <div className="mt-6">
          <h4 className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#A5AEC8]">
            <Cpu className="h-4 w-4 text-[#8055FF]" aria-hidden="true" />
            <span>Technology Stack Breakdown</span>
          </h4>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {project.techBreakdown.map((item) => (
              <div
                key={item.name}
                className="rounded-2xl border border-[#8055FF]/25 bg-[#050713]/75 p-4"
              >
                <span className="inline-block rounded-full border border-[#00E5FF]/35 bg-[#0B1024] px-3 py-0.5 font-mono text-[11px] font-semibold text-[#00E5FF]">
                  {item.name}
                </span>
                <p className="mt-2 text-xs leading-relaxed text-[#A5AEC8] sm:text-sm">
                  {item.usage}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Key Highlights & Learning */}
        <div className="mt-6 rounded-2xl border border-[#00E5FF]/20 bg-[#050713]/80 p-4 sm:p-5">
          <h4 className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#00E5FF]">
            <Lightbulb className="h-4 w-4" aria-hidden="true" />
            <span>Key Highlights &amp; Learning</span>
          </h4>
          <ul className="mt-3 space-y-2">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-xs leading-relaxed text-[#F5F7FF]/90 sm:text-sm"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#00E5FF]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 border-t border-[#A5AEC8]/15 pt-3 text-xs leading-relaxed text-[#A5AEC8] sm:text-sm">
            <strong className="text-[#F5F7FF]">Takeaway: </strong>
            {project.keyLearning}
          </p>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-[#A5AEC8]/15 pt-5">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#00E5FF]/50 bg-[#050713] px-5 py-2 text-sm font-semibold text-[#00E5FF] transition-colors hover:bg-[#00E5FF] hover:text-[#050713]"
            >
              <span>View on GitHub</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center rounded-full bg-[#00E5FF] px-5 py-2 text-sm font-semibold text-[#050713] transition-opacity hover:opacity-90"
          >
            Close Details
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
