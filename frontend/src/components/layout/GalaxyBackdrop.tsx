interface StarPoint {
  id: number;
  left: string;
  top: string;
  size: number;
  opacity: number;
  desktopOnly?: boolean;
  tint: string;
}

const STARS: StarPoint[] = [
  { id: 1, left: '6%', top: '8%', size: 2, opacity: 0.75, tint: '#FFF8F0' },
  { id: 2, left: '14%', top: '24%', size: 1.5, opacity: 0.45, tint: '#FFB732' },
  { id: 3, left: '22%', top: '12%', size: 2, opacity: 0.6, tint: '#C4B2BA' },
  { id: 4, left: '34%', top: '18%', size: 1.5, opacity: 0.5, tint: '#D11D53', desktopOnly: true },
  { id: 5, left: '48%', top: '7%', size: 2, opacity: 0.65, tint: '#FFF8F0' },
  { id: 6, left: '62%', top: '14%', size: 1.5, opacity: 0.45, tint: '#FFB732', desktopOnly: true },
  { id: 7, left: '74%', top: '9%', size: 2.2, opacity: 0.8, tint: '#FFF8F0' },
  { id: 8, left: '88%', top: '17%', size: 1.8, opacity: 0.6, tint: '#D11D53' },
  { id: 9, left: '93%', top: '28%', size: 1.5, opacity: 0.45, tint: '#C4B2BA', desktopOnly: true },
  { id: 10, left: '11%', top: '42%', size: 1.5, opacity: 0.45, tint: '#FFF8F0', desktopOnly: true },
  { id: 11, left: '29%', top: '38%', size: 2, opacity: 0.55, tint: '#F2541B' },
  { id: 12, left: '53%', top: '44%', size: 1.5, opacity: 0.4, tint: '#FFF8F0', desktopOnly: true },
  { id: 13, left: '81%', top: '47%', size: 2, opacity: 0.65, tint: '#FFB732' },
  { id: 14, left: '7%', top: '64%', size: 2, opacity: 0.55, tint: '#D11D53' },
  { id: 15, left: '39%', top: '69%', size: 1.6, opacity: 0.5, tint: '#FFF8F0', desktopOnly: true },
  { id: 16, left: '66%', top: '61%', size: 2, opacity: 0.6, tint: '#F2541B' },
  { id: 17, left: '90%', top: '72%', size: 1.5, opacity: 0.55, tint: '#FFF8F0' },
  { id: 18, left: '18%', top: '84%', size: 2, opacity: 0.6, tint: '#FFB732' },
  { id: 19, left: '49%', top: '88%', size: 1.5, opacity: 0.45, tint: '#C4B2BA', desktopOnly: true },
  { id: 20, left: '77%', top: '91%', size: 2, opacity: 0.7, tint: '#D11D53' },
];

export function GalaxyBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#040206]"
    >
      {/* Subtle controlled crimson, ember & gold nebula washes */}
      <div
        className="absolute -left-[18%] -top-[14%] h-[36rem] w-[36rem] rounded-full opacity-25 md:h-[48rem] md:w-[48rem]"
        style={{
          background:
            'radial-gradient(circle, rgba(209,29,83,0.24) 0%, rgba(242,84,27,0.09) 42%, transparent 72%)',
        }}
      />
      <div
        className="absolute -right-[16%] top-[10%] h-[32rem] w-[32rem] rounded-full opacity-25 md:h-[46rem] md:w-[46rem]"
        style={{
          background:
            'radial-gradient(circle, rgba(255,183,50,0.18) 0%, rgba(242,84,27,0.08) 45%, transparent 72%)',
        }}
      />
      <div
        className="absolute -bottom-[20%] left-[25%] hidden h-[40rem] w-[40rem] rounded-full opacity-20 lg:block"
        style={{
          background:
            'radial-gradient(circle, rgba(122,32,110,0.26) 0%, rgba(255,183,50,0.08) 46%, transparent 74%)',
        }}
      />

      {/* Crisp subtle starfield (reduced density on mobile) */}
      {STARS.map((star) => (
        <span
          key={star.id}
          className={`absolute rounded-full ${star.desktopOnly ? 'hidden md:block' : 'block'}`}
          style={{
            left: star.left,
            top: star.top,
            width: `${star.size}px`,
            height: `${star.size}px`,
            backgroundColor: star.tint,
            opacity: star.opacity,
          }}
        />
      ))}

      {/* Subtle architectural orbital grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #C4B2BA 1px, transparent 1px), linear-gradient(to bottom, #C4B2BA 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />
    </div>
  );
}
