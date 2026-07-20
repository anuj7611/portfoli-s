import { Sparkle } from "./Icons";

const stats = [
  { value: "4+", label: "Years Experience" },
  { value: "40+", label: "Projects Delivered" },
  { value: "25+", label: "Happy Clients" },
  { value: "10+", label: "Technologies" },
];

function Particles() {
  const dots = [
    { top: "8%", left: "72%", size: 3 },
    { top: "18%", left: "88%", size: 2 },
    { top: "28%", left: "78%", size: 4 },
    { top: "42%", left: "92%", size: 2 },
    { top: "55%", left: "70%", size: 3 },
    { top: "12%", left: "95%", size: 2 },
    { top: "65%", left: "85%", size: 2 },
    { top: "35%", left: "68%", size: 2 },
    { top: "48%", left: "80%", size: 3 },
    { top: "22%", left: "82%", size: 2 },
    { top: "72%", left: "75%", size: 2 },
    { top: "5%", left: "80%", size: 2 },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {dots.map((d, i) => (
        <span
          key={i}
          className="particle absolute rounded-full bg-purple-soft/70"
          style={{
            top: d.top,
            left: d.left,
            width: d.size,
            height: d.size,
            boxShadow: "0 0 8px rgba(183, 160, 255, 0.6)",
          }}
        />
      ))}
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden px-5 pb-10 pt-8 sm:px-8 sm:pt-10 lg:px-12 lg:pb-14 xl:px-16">
      {/* Ambient glow */}
      <div
        className="glow-orb pointer-events-none absolute -right-20 top-0 h-[420px] w-[420px] rounded-full bg-purple-glow/25 blur-[100px] sm:h-[520px] sm:w-[520px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute right-10 top-20 h-[280px] w-[280px] rounded-full bg-purple-mid/15 blur-[80px]"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-4">
        {/* Left: Title & intro */}
        <div className="relative z-10 order-2 lg:order-1">
          <h1 className="display-font leading-[0.88] tracking-tight">
            <span className="hero-title-gradient block text-[clamp(3.5rem,12vw,7.5rem)] font-extrabold uppercase">
              Creative
            </span>
            <span className="relative mt-1 block text-[clamp(3.2rem,11vw,7.2rem)] font-extrabold uppercase text-white">
              Developer
              <span className="script-text absolute -bottom-1 right-0 translate-x-1 text-[clamp(2rem,5vw,3.5rem)] font-normal normal-case tracking-normal text-purple-soft sm:-bottom-2 sm:right-4 md:right-8 lg:right-12">
                Portfolio
              </span>
            </span>
          </h1>

          <div className="mt-8 flex flex-col gap-6 sm:mt-10 sm:flex-row sm:items-end sm:gap-12">
            <div className="max-w-[220px]">
              <p className="text-[11px] font-semibold uppercase leading-relaxed tracking-[0.18em] text-white/90 sm:text-xs">
                I Design &amp; Code
                <br />
                Digital Experiences
                <br />
                That Inspire.
              </p>
              <p className="mt-3 font-mono text-[10px] tracking-wider text-dim sm:text-[11px]">
                {"</ CODE. DESIGN. DEPLOY />"}
              </p>
            </div>

            {/* Stats */}
            <div className="grid flex-1 grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4 sm:gap-x-8">
              {stats.map((s) => (
                <div key={s.label} className="stat-item">
                  <div className="display-font text-2xl font-bold text-white sm:text-3xl">
                    {s.value}
                  </div>
                  <div className="mt-1 text-[9px] font-medium uppercase tracking-[0.16em] text-dim sm:text-[10px]">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Portrait */}
        <div className="relative order-1 mx-auto w-full max-w-[420px] lg:order-2 lg:max-w-none">
          <Particles />

          {/* Decorative arc lines */}
          <svg
            className="pointer-events-none absolute -right-2 top-6 h-[85%] w-[70%] text-purple-soft/40 sm:top-4"
            viewBox="0 0 300 400"
            fill="none"
            aria-hidden
          >
            <path
              d="M80 40 C220 20, 280 120, 260 220 C245 300, 180 360, 100 380"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="2 6"
              opacity="0.5"
            />
            <path
              d="M100 60 C210 50, 250 130, 240 210 C228 280, 170 330, 110 350"
              stroke="currentColor"
              strokeWidth="0.8"
              opacity="0.35"
            />
          </svg>

          {/* Sparkles near portrait */}
          <Sparkle className="absolute right-[18%] top-[8%] h-4 w-4 text-purple-soft drop-shadow-[0_0_8px_rgba(183,160,255,0.8)]" />
          <Sparkle className="absolute right-[8%] top-[35%] h-3 w-3 text-purple-soft/80" />
          <Sparkle className="absolute right-[28%] top-[55%] h-2.5 w-2.5 text-purple-soft/70" />

          <div className="relative mx-auto aspect-[4/5] max-h-[520px] w-full max-w-[380px]">
            {/* Glow behind portrait */}
            <div
              className="absolute inset-[10%] rounded-full bg-gradient-to-b from-purple-mid/40 via-purple-glow/25 to-transparent blur-2xl"
              aria-hidden
            />

            <img
              src="/images/hero-portrait.png"
              alt="Creative developer portrait"
              className="relative z-[2] h-full w-full object-contain object-bottom drop-shadow-[0_20px_60px_rgba(109,74,255,0.35)]"
            />

            {/* Available badge */}
            <div className="absolute bottom-[22%] left-0 z-[3] flex items-center gap-2 rounded-full border border-white/10 bg-black/50 px-3 py-1.5 backdrop-blur-md sm:bottom-[18%] sm:left-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-purple-soft opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-purple-soft" />
              </span>
              <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-white/90 sm:text-[10px]">
                Available
                <br className="sm:hidden" />
                <span className="hidden sm:inline"> </span>
                for Projects
              </span>
            </div>

            {/* Circular CD badge */}
            <div className="absolute bottom-[6%] right-0 z-[3] sm:bottom-[4%] sm:right-2">
              <div className="relative flex h-[88px] w-[88px] items-center justify-center sm:h-[100px] sm:w-[100px]">
                <svg className="spin-ring absolute inset-0 h-full w-full" viewBox="0 0 100 100" aria-hidden>
                  <defs>
                    <path
                      id="circlePath"
                      d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0"
                    />
                  </defs>
                  <circle
                    cx="50"
                    cy="50"
                    r="48"
                    fill="none"
                    stroke="rgba(183,160,255,0.25)"
                    strokeWidth="0.5"
                  />
                  <text
                    className="fill-purple-soft/80"
                    style={{ fontSize: "7.5px", letterSpacing: "2.5px", fontWeight: 500 }}
                  >
                    <textPath href="#circlePath" startOffset="0%">
                      CODE · DESIGN · DEPLOY · CREATIVE DEVELOPER ·
                    </textPath>
                  </text>
                </svg>
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-purple-soft/30 bg-black/60 text-sm font-bold tracking-wider text-purple-soft backdrop-blur-sm sm:h-14 sm:w-14 sm:text-base">
                  CD
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
