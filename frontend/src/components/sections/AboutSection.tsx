import { GraduationCap, Globe2, Sparkles } from 'lucide-react';
import { RESUME_DATA } from '../../data/resume';
import { SectionHeading } from '../common/SectionHeading';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div data-reveal>
          <SectionHeading
            id="about-heading"
            eyebrow="01 // Origin Sector"
            title="About Me — My Origin"
            subtitle="Grounded in core computer science and driven by curiosity for how intelligent systems learn and assist people."
          />
        </div>

        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Option 3 — Editorial Silver-Slate Studio Portrait Card */}
          <div data-reveal className="lg:col-span-5">
            <div
              className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#D11D53]/45 p-4 shadow-[0_24px_60px_rgba(0,0,0,0.7)] sm:p-5"
              style={{
                background:
                  'linear-gradient(145deg, rgba(209,29,83,0.16) 0%, rgba(255,183,50,0.1) 48%, rgba(18,9,18,0.95) 100%)',
              }}
            >
              <div className="relative flex-1 overflow-hidden rounded-2xl border border-[#FFF8F0]/12 bg-[#040206]">
                <img
                  src={RESUME_DATA.about.portraitSrc}.replace(/^\//, import.meta.env.BASE_URL)
                  srcSet={RESUME_DATA.about.portraitSrcSet}
                  sizes="(max-width: 1023px) 100vw, 440px"
                  alt={RESUME_DATA.about.portraitAlt}
                  width={RESUME_DATA.about.portraitWidth}
                  height={RESUME_DATA.about.portraitHeight}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] h-full w-full object-cover object-top"
                />
              </div>

              <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-[#C4B2BA]/15 bg-[#040206]/85 px-4 py-3">
                <div>
                  <h3 className="font-display text-base font-bold text-[#FFF8F0] sm:text-lg">
                    {RESUME_DATA.identity.name}
                  </h3>
                  <p className="text-xs text-[#C4B2BA]">
                    Artificial Intelligence Student
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-[#FFB732]/40 bg-[#120912] px-3 py-1 font-mono text-[11px] font-medium text-[#FFB732]">
                  SRM &rsquo;29
                </span>
              </div>
            </div>
          </div>

          {/* Right: Mission Statement + Academic Facts & Languages */}
          <div data-reveal className="flex flex-col gap-6 lg:col-span-7">
            <article className="cosmos-panel cosmos-panel-interactive relative flex-1 overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-9">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 -right-10 h-56 w-56 rounded-full opacity-25"
                style={{
                  background:
                    'radial-gradient(circle, rgba(255,183,50,0.34) 0%, rgba(242,84,27,0.12) 55%, transparent 75%)',
                }}
              />

              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C4B2BA]/15 pb-5">
                <div className="flex items-center gap-2.5">
                  <Sparkles className="h-5 w-5 text-[#D11D53]" aria-hidden="true" />
                  <span className="font-display text-lg font-semibold text-[#FFF8F0]">
                    Mission Statement &amp; Focus
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFB732]/35 bg-[#040206]/80 px-3 py-1 font-mono text-[11px] font-medium text-[#FFB732]">
                  <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                  Open to AI Internships
                </span>
              </div>

              <p className="mt-6 text-base leading-relaxed text-[#FFF8F0]/95 sm:text-lg sm:leading-8">
                {RESUME_DATA.about.introduction}
              </p>

              {/* 4 Key Academic Facts */}
              <dl className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {RESUME_DATA.about.profileFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="rounded-2xl border border-[#C4B2BA]/15 bg-[#040206]/75 p-4"
                  >
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-[#C4B2BA]">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 font-display text-sm font-semibold text-[#FFF8F0] sm:text-base">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {/* Languages from Resume */}
              <div className="mt-4 rounded-2xl border border-[#C4B2BA]/15 bg-[#040206]/75 p-4">
                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#C4B2BA]">
                  <Globe2 className="h-4 w-4 text-[#FFB732]" aria-hidden="true" />
                  <span className="font-mono">Languages</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {RESUME_DATA.about.languages.map((lang) => (
                    <span
                      key={lang}
                      className="rounded-full border border-[#F2541B]/35 bg-[#120912] px-3 py-1 text-xs font-medium text-[#FFF8F0]"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
