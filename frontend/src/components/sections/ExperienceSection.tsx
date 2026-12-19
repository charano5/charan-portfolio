import { Briefcase, Clock, Sparkles } from 'lucide-react';
import { RESUME_DATA } from '../../data/resume';
import { SectionHeading } from '../common/SectionHeading';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-5xl">
        <div data-reveal>
          <SectionHeading
            id="experience-heading"
            eyebrow="05 // Career Constellation"
            title="Experience — My Career Constellation"
            subtitle="Industry exposure applying software operations, collaboration, and problem-solving in a live environment."
          />
        </div>

        <div className="relative pl-8 sm:pl-12">
          {/* Constellation vertical beacon line */}
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-3 top-6 w-px bg-gradient-to-b from-[#8055FF] via-[#00E5FF] to-transparent sm:left-5"
          />

          <div className="space-y-8">
            {RESUME_DATA.experience.map((exp) => (
              <article key={exp.id} data-reveal className="relative">
                {/* Constellation Star Node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] top-7 flex h-5 w-5 items-center justify-center rounded-full border border-[#8055FF] bg-[#050713] shadow-[0_0_18px_rgba(128,85,255,0.6)] sm:-left-[37px]"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-[#00E5FF]" />
                </span>

                <div className="cosmos-panel cosmos-panel-interactive relative overflow-hidden rounded-3xl p-6 sm:p-8">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full opacity-25"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(128,85,255,0.45) 0%, rgba(0,229,255,0.12) 52%, transparent 74%)',
                    }}
                  />

                  <div className="flex flex-col justify-between gap-4 border-b border-[#A5AEC8]/15 pb-5 sm:flex-row sm:items-center">
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#8055FF]/45 bg-[#050713] shadow-[0_0_20px_rgba(128,85,255,0.2)]">
                        <Briefcase className="h-5 w-5 text-[#00E5FF]" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="font-mono text-xs uppercase tracking-wider text-[#00E5FF]">
                          {exp.company}
                        </p>
                        <h3 className="mt-1 font-display text-xl font-bold text-[#F5F7FF] sm:text-2xl">
                          {exp.role}
                        </h3>
                      </div>
                    </div>

                    <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#8055FF]/40 bg-[#050713]/85 px-4 py-1.5 font-mono text-xs font-medium text-[#F5F7FF]">
                      <Clock className="h-3.5 w-3.5 text-[#00E5FF]" aria-hidden="true" />
                      {exp.duration}
                    </span>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-[#F5F7FF]/95 sm:text-base sm:leading-7">
                    {exp.description}
                  </p>

                  <div className="mt-6">
                    <p className="mb-3 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#A5AEC8]">
                      <Sparkles className="h-3.5 w-3.5 text-[#8055FF]" aria-hidden="true" />
                      Core Areas Strengthened
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {exp.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[#00E5FF]/30 bg-[#050713]/85 px-3.5 py-1.5 text-xs font-medium text-[#F5F7FF]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
