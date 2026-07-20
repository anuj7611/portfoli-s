import { ArrowUpRight } from "./Icons";

const projects = [
  {
    num: "01",
    title: "Brandix Studio",
    category: "Web Design & Development",
    image: "/images/project-1.png",
    overlay: "Elevate Your Brand",
    accent: "from-purple-glow/80 via-purple-mid/40 to-transparent",
  },
  {
    num: "02",
    title: "Taskly App",
    category: "Dashboard Design & Development",
    image: "https://images.pexels.com/photos/12969403/pexels-photo-12969403.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    overlay: "Manage Projects Like a Pro",
    accent: "from-indigo-600/70 via-purple-mid/30 to-transparent",
  },
  {
    num: "03",
    title: "Hosteria",
    category: "Landing Page Design & Development",
    image: "/images/project-3.png",
    overlay: "Ultra Fast Web Hosting",
    accent: "from-violet-900/80 via-purple-glow/30 to-transparent",
  },
];

export function FeaturedProjects() {
  return (
    <section className="relative px-5 py-14 sm:px-8 lg:px-12 lg:py-16 xl:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="reveal mb-8 flex items-end justify-between gap-4">
          <h2 className="display-font text-2xl font-bold uppercase tracking-wide text-white sm:text-3xl">
            Featured Projects
          </h2>
          <a
            href="#projects"
            className="group flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted transition-colors hover:text-purple-soft sm:text-xs"
          >
            View All Projects
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {projects.map((p, i) => (
            <article
              key={p.num}
              className={`project-card reveal reveal-delay-${i + 1} group cursor-pointer overflow-hidden rounded-2xl border border-border bg-card`}
            >
              <div className="relative aspect-[16/11] overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  className="project-img h-full w-full object-cover"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${p.accent}`}
                />
                <span className="absolute left-4 top-4 font-mono text-[10px] tracking-widest text-white/70">
                  {p.num}
                </span>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="display-font text-lg font-bold leading-tight text-white sm:text-xl">
                    {p.overlay}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between gap-3 px-5 py-4">
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-white">
                    {p.title}
                  </h3>
                  <p className="mt-0.5 text-[11px] text-muted">{p.category}</p>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border text-muted transition-all group-hover:border-purple/50 group-hover:bg-purple/10 group-hover:text-purple-soft">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
