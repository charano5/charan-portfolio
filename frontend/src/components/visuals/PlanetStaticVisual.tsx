export function PlanetStaticVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto flex aspect-square w-full max-w-[190px] items-center justify-center sm:max-w-[290px] md:max-w-[330px] lg:max-w-[440px]"
    >
      {/* Atmospheric nebula glow */}
      <div
        className="animate-pulse-soft absolute inset-4 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(255,183,50,0.22) 0%, rgba(209,29,83,0.18) 46%, rgba(242,84,27,0.06) 66%, transparent 76%)',
        }}
      />

      {/* Outer tilted orbital ring */}
      <svg
        viewBox="0 0 400 400"
        className="animate-orbit-slow absolute inset-0 h-full w-full"
        fill="none"
      >
        <defs>
          <linearGradient id="heroRingA" x1="20" y1="200" x2="380" y2="200" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D11D53" stopOpacity="0.18" />
            <stop offset="50%" stopColor="#FFB732" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#F2541B" stopOpacity="0.22" />
          </linearGradient>
          <linearGradient id="heroRingB" x1="50" y1="200" x2="350" y2="200" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFB732" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#D11D53" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#FFB732" stopOpacity="0.15" />
          </linearGradient>
        </defs>

        <ellipse
          cx="200"
          cy="200"
          rx="184"
          ry="66"
          transform="rotate(-22 200 200)"
          stroke="url(#heroRingA)"
          strokeWidth="1.5"
        />
        <ellipse
          cx="200"
          cy="200"
          rx="156"
          ry="54"
          transform="rotate(24 200 200)"
          stroke="url(#heroRingB)"
          strokeWidth="1.25"
          strokeDasharray="6 6"
        />

        {/* Orbital satellite nodes */}
        <circle cx="368" cy="133" r="4.5" fill="#FFB732" />
        <circle cx="48" cy="258" r="3.5" fill="#D11D53" />
      </svg>

      {/* Secondary counter-rotating halo ring */}
      <svg
        viewBox="0 0 400 400"
        className="animate-orbit-reverse absolute inset-6 h-[calc(100%-3rem)] w-[calc(100%-3rem)] opacity-75"
        fill="none"
      >
        <circle
          cx="200"
          cy="200"
          r="150"
          stroke="#F2541B"
          strokeOpacity="0.28"
          strokeWidth="1"
          strokeDasharray="3 10"
        />
        <circle cx="200" cy="50" r="3" fill="#F2541B" />
      </svg>

      {/* Luminous AI planet core */}
      <div className="animate-float-gentle relative flex h-[54%] w-[54%] items-center justify-center rounded-full border border-[#FFB732]/40 shadow-[0_0_55px_rgba(255,183,50,0.22),inset_0_0_38px_rgba(209,29,83,0.35)]">
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background:
              'radial-gradient(circle at 32% 28%, rgba(255,183,50,0.52) 0%, rgba(242,84,27,0.34) 36%, rgba(209,29,83,0.42) 68%, #040206 100%)',
          }}
        />
        {/* Crisp geodesic wireframe SVG */}
        <svg viewBox="0 0 200 200" className="relative h-full w-full opacity-55" fill="none">
          <circle cx="100" cy="100" r="96" stroke="#FFB732" strokeOpacity="0.35" strokeWidth="1" />
          <ellipse cx="100" cy="100" rx="96" ry="34" stroke="#FFF8F0" strokeOpacity="0.22" strokeWidth="0.9" />
          <ellipse cx="100" cy="100" rx="38" ry="96" stroke="#FFB732" strokeOpacity="0.24" strokeWidth="0.9" />
          <ellipse
            cx="100"
            cy="100"
            rx="72"
            ry="96"
            transform="rotate(35 100 100)"
            stroke="#D11D53"
            strokeOpacity="0.34"
            strokeWidth="0.9"
          />
          <circle cx="64" cy="70" r="2.2" fill="#FFF8F0" />
          <circle cx="132" cy="84" r="2.5" fill="#FFB732" />
          <circle cx="96" cy="134" r="2.2" fill="#D11D53" />
        </svg>
      </div>
    </div>
  );
}
