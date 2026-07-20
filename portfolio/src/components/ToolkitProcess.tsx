import {
  HtmlIcon,
  CssIcon,
  JsIcon,
  TsIcon,
  ReactIcon,
  NextIcon,
  TailwindIcon,
  NodeIcon,
  GitIcon,
  FigmaIcon,
  VsCodeIcon,
  FirebaseIcon,
  ArrowUpRight,
  Sparkle,
} from "./Icons";

const tools = [
  { name: "HTML5", Icon: HtmlIcon },
  { name: "CSS3", Icon: CssIcon },
  { name: "JavaScript", Icon: JsIcon },
  { name: "TypeScript", Icon: TsIcon },
  { name: "React", Icon: ReactIcon },
  { name: "Next.js", Icon: NextIcon },
  { name: "Tailwind CSS", Icon: TailwindIcon },
  { name: "Node.js", Icon: NodeIcon },
  { name: "Git & GitHub", Icon: GitIcon },
  { name: "Figma", Icon: FigmaIcon },
  { name: "VS Code", Icon: VsCodeIcon },
  { name: "Firebase", Icon: FirebaseIcon },
];

const steps = [
  {
    num: "01",
    title: "Discover",
    desc: "Understanding your goals, audience and requirements.",
  },
  {
    num: "02",
    title: "Design",
    desc: "Creating wireframes and visuals that communicate.",
  },
  {
    num: "03",
    title: "Develop",
    desc: "Building clean, responsive and scalable solutions.",
  },
  {
    num: "04",
    title: "Deliver",
    desc: "Testing, optimizing and launching with care.",
  },
];

export function ToolkitProcess() {
  return (
    <section className="relative px-5 py-14 sm:px-8 lg:px-12 lg:py-16 xl:px-16">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1fr_1fr_0.9fr] lg:gap-5">
        {/* Toolkit */}
        <div className="reveal rounded-2xl border border-border bg-card p-6 sm:p-7">
          <h2 className="display-font text-xl font-bold uppercase tracking-wide text-white sm:text-2xl">
            My Toolkit
          </h2>
          <div className="mt-6 grid grid-cols-4 gap-3">
            {tools.map((t) => (
              <div
                key={t.name}
                className="tool-item flex flex-col items-center gap-2 rounded-xl border border-border/60 bg-surface/50 px-2 py-3"
                title={t.name}
              >
                <t.Icon className="h-6 w-6 text-purple-soft" />
                <span className="text-center text-[8px] font-medium uppercase tracking-wider text-dim sm:text-[9px]">
                  {t.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Work Process */}
        <div className="reveal reveal-delay-1 rounded-2xl border border-border bg-card p-6 sm:p-7">
          <h2 className="display-font text-xl font-bold uppercase tracking-wide text-white sm:text-2xl">
            Work Process
          </h2>
          <ol className="mt-6 space-y-5">
            {steps.map((s, i) => (
              <li key={s.num} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-purple/30 bg-purple/10 font-mono text-[10px] font-semibold text-purple-soft">
                    {s.num}
                  </span>
                  {i < steps.length - 1 && (
                    <span className="mt-1 w-px flex-1 bg-border" aria-hidden />
                  )}
                </div>
                <div className="pb-1">
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-white">
                    {s.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {s.desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* CTA Card */}
        <div className="reveal reveal-delay-2 relative flex flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-[#c4b0ff] via-[#b8a0ff] to-[#a78bfa] p-6 sm:p-7">
          {/* Decorative sparkles */}
          <Sparkle className="absolute right-6 top-6 h-4 w-4 text-white/50" />
          <Sparkle className="absolute bottom-24 right-10 h-3 w-3 text-white/40" />
          <div
            className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/20 blur-2xl"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -bottom-10 -left-6 h-28 w-28 rounded-full bg-purple-deep/30 blur-2xl"
            aria-hidden
          />

          <div className="relative">
            <h2 className="display-font text-2xl font-extrabold uppercase leading-tight tracking-wide text-[#1a1030] sm:text-3xl">
              Let&apos;s Build
              <br />
              Something
              <br />
              Amazing
              <br />
              Together.
              <Sparkle className="ml-1 inline h-4 w-4 text-[#1a1030]/80" />
            </h2>
            <p className="mt-4 max-w-[220px] text-xs leading-relaxed text-[#2a1f45]/80">
              I&apos;m open to new opportunities and exciting collaborations.
            </p>
          </div>

          <a
            href="#contact"
            className="cta-btn relative mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-[#1a1030] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white"
          >
            Get in Touch
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
