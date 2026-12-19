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
            'radial-gradient(circle, rgba(0,229,255,0.22) 0%, rgba(128,85,255,0.18) 46%, rgba(40,123,255,0.06) 66%, transparent 76%)',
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
            <stop offset="0%" stopColor="#8055FF" stopOpacity="0.15" />
            <stop offset="50%" stopColor="#00E5FF" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#287BFF" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="heroRingB" x1="50" y1="200" x2="350" y2="200" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#8055FF" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#00E5FF" stopOpacity="0.15" />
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
        <circle cx="368" cy="133" r="4.5" fill="#00E5FF" />
        <circle cx="48" cy="258" r="3.5" fill="#8055FF" />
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
          stroke="#287BFF"
          strokeOpacity="0.28"
          strokeWidth="1"
          strokeDasharray="3 10"
        />
        <circle cx="200" cy="50" r="3" fill="#287BFF" />
      </svg>

      {/* Luminous AI planet core */}
      <div className="animate-float-gentle relative flex h-[54%] w-[54%] items-center justify-center rounded-full border border-[#00E5FF]/40 shadow-[0_0_55px_rgba(0,229,255,0.22),inset_0_0_38px_rgba(128,85,255,0.35)]">
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background:
              'radial-gradient(circle at 32% 28%, rgba(0,229,255,0.52) 0%, rgba(40,123,255,0.34) 36%, rgba(128,85,255,0.42) 68%, #050713 100%)',
          }}
        />
        {/* Crisp geodesic wireframe SVG */}
        <svg viewBox="0 0 200 200" className="relative h-full w-full opacity-55" fill="none">
          <circle cx="100" cy="100" r="96" stroke="#00E5FF" strokeOpacity="0.35" strokeWidth="1" />
          <ellipse cx="100" cy="100" rx="96" ry="34" stroke="#F5F7FF" strokeOpacity="0.22" strokeWidth="0.9" />
          <ellipse cx="100" cy="100" rx="38" ry="96" stroke="#00E5FF" strokeOpacity="0.24" strokeWidth="0.9" />
          <ellipse
            cx="100"
            cy="100"
            rx="72"
            ry="96"
            transform="rotate(35 100 100)"
            stroke="#8055FF"
            strokeOpacity="0.32"
            strokeWidth="0.9"
          />
          <circle cx="64" cy="70" r="2.2" fill="#F5F7FF" />
          <circle cx="132" cy="84" r="2.5" fill="#00E5FF" />
          <circle cx="96" cy="134" r="2.2" fill="#8055FF" />
        </svg>
      </div>
    </div>
  );
}
