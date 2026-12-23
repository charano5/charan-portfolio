import { useMemo, useState } from 'react';
import { Cpu, Layers, Orbit, Terminal } from 'lucide-react';
import {
  RESUME_DATA,
  type SkillCategoryId,
  type SkillDomain,
  type SkillNode,
} from '../../data/resume';
import { SectionHeading } from '../common/SectionHeading';

const DOMAIN_ICONS: Record<SkillCategoryId, typeof Terminal> = {
  programming: Terminal,
  'ai-ml': Cpu,
  'dev-tools': Layers,
};

const ORBIT_RADII: Record<SkillCategoryId, number> = {
  programming: 88,
  'ai-ml': 170,
  'dev-tools': 252,
};

const ORBIT_START_DEG: Record<SkillCategoryId, number> = {
  programming: -45,
  'ai-ml': -90,
  'dev-tools': -64,
};

const MAP_SIZE = 660;
const MAP_CENTER = MAP_SIZE / 2;

function getOrbitPosition(
  index: number,
  total: number,
  radius: number,
  startDeg: number,
) {
  const angleDeg = startDeg + (360 / total) * index;
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: MAP_CENTER + radius * Math.cos(rad),
    y: MAP_CENTER + radius * Math.sin(rad),
  };
}

export function SkillsSection() {
  const domains: SkillDomain[] = RESUME_DATA.skillDomains;
  const allSkills = useMemo<SkillNode[]>(
    () => domains.flatMap((domain) => domain.skills),
    [domains],
  );

  const [selectedSkill, setSelectedSkill] = useState<SkillNode>(allSkills[0]);
  const [activeFilter, setActiveFilter] = useState<SkillCategoryId | 'all'>('all');

  const activeDomain: SkillDomain =
    domains.find((d) => d.id === selectedSkill.category) ?? domains[0];

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div data-reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            id="skills-heading"
            eyebrow="02 // Technology Galaxy"
            title="Skills — My Technology Galaxy"
            subtitle="Explore my core programming, AI/ML, and software engineering stack. Hover on desktop or tap on mobile to inspect each technology."
          />

          {/* Orbit filter tabs */}
          <div
            role="tablist"
            aria-label="Filter skill galaxy by category"
            className="mb-8 flex flex-wrap gap-2 lg:mb-12"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'all'}
              onClick={() => setActiveFilter('all')}
              className={`min-h-[40px] rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                activeFilter === 'all'
                  ? 'bg-[#FFB732] font-semibold text-[#040206]'
                  : 'border border-[#C4B2BA]/20 bg-[#120912]/85 text-[#C4B2BA] hover:text-[#FFF8F0]'
              }`}
            >
              All Galaxies
            </button>
            {domains.map((domain) => {
              const selected = activeFilter === domain.id;
              return (
                <button
                  key={domain.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setActiveFilter(domain.id);
                    setSelectedSkill(domain.skills[0]);
                  }}
                  className={`min-h-[40px] rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                    selected
                      ? 'border border-[#FFB732]/60 bg-[#120912] font-semibold text-[#FFB732] shadow-[0_0_18px_rgba(255,183,50,0.18)]'
                      : 'border border-[#C4B2BA]/20 bg-[#120912]/85 text-[#C4B2BA] hover:text-[#FFF8F0]'
                  }`}
                >
                  {domain.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop Interactive Orbital Solar System + Telemetry Inspector */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:items-start lg:gap-8">
          {/* Interactive Orbital Constellation Map */}
          <div className="lg:col-span-7">
            <div className="cosmos-panel relative mx-auto aspect-square w-full max-w-[660px] overflow-hidden rounded-3xl p-4">
              {/* Background orbital rings SVG */}
              <svg
                viewBox={`0 0 ${MAP_SIZE} ${MAP_SIZE}`}
                className="pointer-events-none absolute inset-0 h-full w-full"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="skillSunGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FFB732" stopOpacity="0.45" />
                    <stop offset="48%" stopColor="#D11D53" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#040206" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx={MAP_CENTER} cy={MAP_CENTER} r="92" fill="url(#skillSunGlow)" />

                {domains.map((domain) => {
                  const r = ORBIT_RADII[domain.id];
                  const dimmed =
                    activeFilter !== 'all' && activeFilter !== domain.id;
                  return (
                    <circle
                      key={domain.id}
                      cx={MAP_CENTER}
                      cy={MAP_CENTER}
                      r={r}
                      stroke={domain.accent}
                      strokeOpacity={dimmed ? 0.1 : 0.34}
                      strokeWidth={dimmed ? 1 : 1.4}
                      strokeDasharray={domain.id === 'ai-ml' ? '6 5' : undefined}
                    />
                  );
                })}
              </svg>

              {/* Central AI Core */}
              <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 flex h-[74px] w-[74px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-[#FFB732]/50 bg-[#040206] shadow-[0_0_32px_rgba(255,183,50,0.28)]">
                <Orbit className="h-4 w-4 text-[#FFB732]" aria-hidden="true" />
                <span className="mt-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#FFF8F0]">
                  AI Core
                </span>
              </div>

              {/* Orbiting Skill Planets */}
              {domains.map((domain) => {
                const radius = ORBIT_RADII[domain.id];
                const startDeg = ORBIT_START_DEG[domain.id];
                const dimmed =
                  activeFilter !== 'all' && activeFilter !== domain.id;

                return domain.skills.map((skill, idx) => {
                  const { x, y } = getOrbitPosition(
                    idx,
                    domain.skills.length,
                    radius,
                    startDeg,
                  );
                  const isSelected = selectedSkill.id === skill.id;
                  const leftPct = (x / MAP_SIZE) * 100;
                  const topPct = (y / MAP_SIZE) * 100;

                  return (
                    <button
                      key={skill.id}
                      type="button"
                      onMouseEnter={() => setSelectedSkill(skill)}
                      onFocus={() => setSelectedSkill(skill)}
                      onClick={() => setSelectedSkill(skill)}
                      aria-pressed={isSelected}
                      style={{
                        left: `${leftPct}%`,
                        top: `${topPct}%`,
                      }}
                      className={`group absolute z-20 -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-200 hover:z-40 focus-visible:z-40 ${
                        dimmed ? 'opacity-25' : 'opacity-100'
                      }`}
                    >
                      <span
                        className={`flex max-w-[136px] items-center gap-1.5 rounded-2xl border bg-[#040206]/95 px-2.5 py-1 text-left text-[11px] font-medium leading-tight text-[#FFF8F0] shadow-md transition-colors duration-150 ${
                          isSelected
                            ? 'border-[#FFB732]/70 shadow-[0_0_16px_rgba(255,183,50,0.22)]'
                            : 'border-[#C4B2BA]/25 group-hover:border-[#FFB732]/60'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 shrink-0 rounded-full"
                          style={{
                            backgroundColor: domain.accent,
                            boxShadow: isSelected
                              ? `0 0 12px ${domain.accent}`
                              : `0 0 6px ${domain.accent}`,
                          }}
                        />
                        <span
                          className={
                            isSelected ? 'text-[#FFB732] font-semibold' : ''
                          }
                        >
                          {skill.name}
                        </span>
                      </span>
                    </button>
                  );
                });
              })}
            </div>
          </div>

          {/* Right: Fixed-Height Telemetry Inspector & Quick Selector (zero layout shift) */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <div
              aria-live="polite"
              className="cosmos-panel relative flex min-h-[276px] flex-col justify-between overflow-hidden rounded-3xl p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span
                    className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-wider"
                    style={{
                      borderColor: `${activeDomain.accent}55`,
                      color: activeDomain.accent,
                      backgroundColor: 'rgba(4, 2, 6, 0.85)',
                    }}
                  >
                    {activeDomain.orbitLabel}
                  </span>
                  <span className="font-mono text-xs text-[#C4B2BA]">
                    {selectedSkill.shortTag}
                  </span>
                </div>

                <h3 className="mt-4 flex min-h-[3.75rem] items-center font-display text-2xl font-bold leading-snug text-[#FFF8F0]">
                  {selectedSkill.name}
                </h3>

                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-[#C4B2BA]">
                  {selectedSkill.categoryLabel}
                </p>

                <p className="mt-3 min-h-[4.5rem] text-sm leading-relaxed text-[#FFF8F0]/90">
                  {selectedSkill.detail}
                </p>
              </div>

              <div className="mt-4 border-t border-[#C4B2BA]/15 pt-4 text-xs text-[#C4B2BA]">
                Hover or select any planet in the galaxy to inspect its role in my studies and projects.
              </div>
            </div>

            {/* Structured domain summary cards */}
            <div className="grid gap-3">
              {domains.map((domain) => {
                const Icon = DOMAIN_ICONS[domain.id];
                const isActiveDomain = activeFilter === 'all' || activeFilter === domain.id;
                return (
                  <div
                    key={domain.id}
                    className={`cosmos-panel rounded-2xl p-4 transition-opacity ${
                      isActiveDomain ? 'opacity-100' : 'opacity-45'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon
                        className="h-4 w-4 shrink-0"
                        style={{ color: domain.accent }}
                        aria-hidden="true"
                      />
                      <h3 className="font-display text-sm font-semibold text-[#FFF8F0]">
                        {domain.title}
                      </h3>
                      <span className="ml-auto font-mono text-[11px] text-[#C4B2BA]">
                        {domain.skills.length} nodes
                      </span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {domain.skills.map((skill) => {
                        const isSelected = selectedSkill.id === skill.id;
                        return (
                          <button
                            key={skill.id}
                            type="button"
                            onMouseEnter={() => setSelectedSkill(skill)}
                            onFocus={() => setSelectedSkill(skill)}
                            onClick={() => setSelectedSkill(skill)}
                            className={`rounded-full px-2.5 py-1 text-xs transition-colors ${
                              isSelected
                                ? 'bg-[#FFB732] font-semibold text-[#040206]'
                                : 'border border-[#C4B2BA]/20 bg-[#040206]/75 text-[#C4B2BA] hover:border-[#FFB732]/50 hover:text-[#FFF8F0]'
                            }`}
                          >
                            {skill.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile & Tablet Touch-First Planetary Galaxy Layout */}
        <div className="flex flex-col gap-5 lg:hidden">
          {domains
            .filter((d) => activeFilter === 'all' || activeFilter === d.id)
            .map((domain) => {
              const Icon = DOMAIN_ICONS[domain.id];
              const domainSelectedSkill =
                domain.skills.find((s) => s.id === selectedSkill.id) ?? null;

              return (
                <div
                  key={domain.id}
                  className="cosmos-panel rounded-3xl p-5 sm:p-6"
                >
                  <div className="flex items-start gap-3">
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border bg-[#040206]"
                      style={{
                        borderColor: `${domain.accent}55`,
                        boxShadow: `0 0 18px ${domain.accent}24`,
                      }}
                    >
                      <Icon
                        className="h-5 w-5"
                        style={{ color: domain.accent }}
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <p
                        className="font-mono text-[11px] uppercase tracking-wider"
                        style={{ color: domain.accent }}
                      >
                        {domain.orbitLabel}
                      </p>
                      <h3 className="mt-0.5 font-display text-lg font-semibold text-[#FFF8F0]">
                        {domain.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#C4B2BA]">
                        {domain.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Tap-to-inspect planet nodes */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {domain.skills.map((skill) => {
                      const isSelected = selectedSkill.id === skill.id;
                      return (
                        <button
                          key={skill.id}
                          type="button"
                          aria-expanded={isSelected}
                          onClick={() => setSelectedSkill(skill)}
                          className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
                            isSelected
                              ? 'bg-[#FFB732] font-semibold text-[#040206] shadow-[0_0_18px_rgba(255,183,50,0.28)]'
                              : 'border border-[#C4B2BA]/20 bg-[#040206]/80 text-[#FFF8F0] hover:border-[#FFB732]/50'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className="h-2 w-2 rounded-full"
                            style={{
                              backgroundColor: isSelected ? '#040206' : domain.accent,
                            }}
                          />
                          <span>{skill.name}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Inline revealed skill detail on tap */}
                  {domainSelectedSkill && (
                    <div
                      aria-live="polite"
                      className="mt-4 rounded-2xl border border-[#FFB732]/30 bg-[#040206]/85 p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-sm font-semibold text-[#FFB732]">
                          {domainSelectedSkill.name}
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[#C4B2BA]">
                          {domainSelectedSkill.shortTag}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#FFF8F0]/90 sm:text-sm">
                        {domainSelectedSkill.detail}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
        </div>
      </div>
    </section>
  );
}
