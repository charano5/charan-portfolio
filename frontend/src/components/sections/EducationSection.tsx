import { Award, Calendar, GraduationCap } from 'lucide-react';
import { RESUME_DATA } from '../../data/resume';
import { SectionHeading } from '../common/SectionHeading';

export function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-5xl">
        <div data-reveal>
          <SectionHeading
            id="education-heading"
            eyebrow="04 // Learning Orbit"
            title="Education — My Learning Orbit"
            subtitle="Academic milestones charting my progression into Artificial Intelligence engineering."
          />
        </div>

        {/* Glowing Orbital Timeline */}
        <div className="relative pl-8 sm:pl-12">
          {/* Luminous orbital path line */}
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-3 top-6 w-px bg-gradient-to-b from-[#00E5FF] via-[#287BFF] to-[#8055FF]/40 sm:left-5"
          />

          <ol className="space-y-8">
            {RESUME_DATA.education.map((item, idx) => (
              <li key={item.id} data-reveal className="relative">
                {/* Orbital Milestone Planet Node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] top-6 flex h-5 w-5 items-center justify-center rounded-full border bg-[#050713] sm:-left-[37px]"
                  style={{
                    borderColor: item.accent,
                    boxShadow: `0 0 18px ${item.accent}66`,
                  }}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: item.accent }}
                  />
                </span>

                <div className="cosmos-panel cosmos-panel-interactive rounded-3xl p-6 sm:p-7">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div className="flex items-start gap-3.5">
                      <div
                        className="mt-0.5 hidden h-11 w-11 shrink-0 items-center justify-center rounded-2xl border bg-[#050713] sm:flex"
                        style={{ borderColor: `${item.accent}44` }}
                      >
                        <GraduationCap
                          className="h-5 w-5"
                          style={{ color: item.accent }}
                          aria-hidden="true"
                        />
                      </div>

                      <div>
                        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A5AEC8]">
                          Orbit Node 0{idx + 1}
                        </span>
                        <h3 className="mt-1 font-display text-xl font-bold text-[#F5F7FF] sm:text-2xl">
                          {item.institution}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-[#00E5FF] sm:text-base">
                          {item.credential}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 sm:justify-end">
                      {item.period && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A5AEC8]/20 bg-[#050713]/85 px-3.5 py-1.5 font-mono text-xs text-[#A5AEC8]">
                          <Calendar className="h-3.5 w-3.5 text-[#00E5FF]" aria-hidden="true" />
                          {item.period}
                        </span>
                      )}
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-xs font-semibold text-[#F5F7FF]"
                        style={{
                          borderColor: `${item.accent}55`,
                          backgroundColor: 'rgba(5, 7, 19, 0.9)',
                        }}
                      >
                        <Award
                          className="h-3.5 w-3.5"
                          style={{ color: item.accent }}
                          aria-hidden="true"
                        />
                        {item.score}
                      </span>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
