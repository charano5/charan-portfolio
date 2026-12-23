interface SectionHeadingProps {
  id?: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  subtitle,
  align = 'left',
}: SectionHeadingProps) {
  const alignment =
    align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start';

  return (
    <div className={`mb-10 flex max-w-2xl flex-col gap-3 sm:mb-12 ${alignment}`}>
      <span className="inline-flex items-center gap-2 rounded-full border border-[#FFB732]/25 bg-[#120912]/85 px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#FFB732]">
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-[#FFB732] shadow-[0_0_8px_#FFB732]"
        />
        {eyebrow}
      </span>
      <h2
        id={id}
        className="font-display text-3xl font-bold tracking-tight text-[#FFF8F0] sm:text-4xl"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="text-sm leading-relaxed text-[#C4B2BA] sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}
