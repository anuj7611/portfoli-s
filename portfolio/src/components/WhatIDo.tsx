import { DesignIcon, CodeIcon, CubeIcon, BoltIcon, Sparkle } from "./Icons";

const services = [
  {
    num: "01",
    title: "Web Design",
    desc: "Pixel-perfect designs that combine creativity with strategy.",
    Icon: DesignIcon,
  },
  {
    num: "02",
    title: "Web Development",
    desc: "Clean, scalable code with modern frameworks and best practices.",
    Icon: CodeIcon,
  },
  {
    num: "03",
    title: "UI/UX Design",
    desc: "Intuitive interfaces designed for seamless user experiences.",
    Icon: CubeIcon,
  },
  {
    num: "04",
    title: "Optimization",
    desc: "Speed, SEO and performance tweaks that drive results.",
    Icon: BoltIcon,
  },
];

export function WhatIDo() {
  return (
    <section className="relative px-5 py-14 sm:px-8 lg:px-12 lg:py-16 xl:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-8">
          {/* Left intro */}
          <div className="reveal">
            <div className="flex items-center gap-2">
              <h2 className="display-font text-2xl font-bold uppercase tracking-wide text-white sm:text-3xl">
                What
                <br />I Do
              </h2>
              <Sparkle className="mb-6 h-4 w-4 text-purple-soft" />
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
              I design, build and ship modern websites and web applications that
              are fast, responsive and user-focused.
            </p>
          </div>

          {/* Service cards */}
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {services.map((s, i) => (
              <article
                key={s.num}
                className={`service-card reveal reveal-delay-${i + 1} group flex flex-col rounded-2xl border border-border bg-card p-5 sm:p-6`}
              >
                <div className="mb-6 flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-purple-soft transition-colors group-hover:border-purple/40 group-hover:bg-purple/10">
                  <s.Icon className="h-5 w-5" />
                </div>
                <h3 className="display-font text-sm font-bold uppercase tracking-wide text-white">
                  {s.title}
                </h3>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-muted">
                  {s.desc}
                </p>
                <span className="mt-5 font-mono text-[10px] tracking-widest text-dim">
                  {s.num}
                </span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
