import {
  MailIcon,
  PhoneIcon,
  GlobeIcon,
  PinIcon,
  GithubIcon,
  LinkedInIcon,
  DribbbleIcon,
  BehanceIcon,
} from "./Icons";

const contactItems = [
  {
    Icon: MailIcon,
    label: "hello@yourname.dev",
    href: "mailto:hello@yourname.dev",
  },
  {
    Icon: PhoneIcon,
    label: "+123 456 7890",
    href: "tel:+1234567890",
  },
  {
    Icon: GlobeIcon,
    label: "yourname.dev",
    href: "https://yourname.dev",
  },
  {
    Icon: PinIcon,
    label: "Based in Your City",
    href: undefined,
  },
];

const socials = [
  { Icon: GithubIcon, label: "GitHub", href: "#" },
  { Icon: LinkedInIcon, label: "LinkedIn", href: "#" },
  { Icon: DribbbleIcon, label: "Dribbble", href: "#" },
  { Icon: BehanceIcon, label: "Behance", href: "#" },
];

export function Contact() {
  return (
    <section
      id="contact"
      className="relative px-5 pb-16 pt-6 sm:px-8 lg:px-12 xl:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <div className="reveal relative overflow-hidden rounded-3xl border border-border bg-card">
          {/* Soft purple glow behind portrait */}
          <div
            className="pointer-events-none absolute left-1/2 top-0 h-48 w-48 -translate-x-1/2 rounded-full bg-purple-glow/20 blur-3xl"
            aria-hidden
          />

          <div className="relative grid items-center gap-8 px-6 py-10 sm:px-10 lg:grid-cols-[1fr_auto_1fr] lg:gap-6 lg:px-12 lg:py-12">
            {/* Contact info */}
            <div>
              <h2 className="display-font text-xl font-bold uppercase tracking-wide text-white sm:text-2xl">
                Contact
              </h2>
              <ul className="mt-6 space-y-3.5">
                {contactItems.map((c) => (
                  <li key={c.label}>
                    {c.href ? (
                      <a
                        href={c.href}
                        className="group flex items-center gap-3 text-sm text-muted transition-colors hover:text-purple-soft"
                      >
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-purple-soft transition-colors group-hover:border-purple/40">
                          <c.Icon className="h-4 w-4" />
                        </span>
                        {c.label}
                      </a>
                    ) : (
                      <span className="flex items-center gap-3 text-sm text-muted">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-purple-soft">
                          <c.Icon className="h-4 w-4" />
                        </span>
                        {c.label}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Center portrait */}
            <div className="relative mx-auto">
              <div
                className="absolute inset-0 -m-4 rounded-full bg-gradient-to-b from-purple-mid/30 to-transparent blur-xl"
                aria-hidden
              />
              {/* Arch frame */}
              <div className="relative h-44 w-36 overflow-hidden rounded-t-full border border-purple/20 bg-gradient-to-b from-purple-glow/20 to-surface sm:h-52 sm:w-40">
                <img
                  src="/images/hero-portrait.png"
                  alt="Developer portrait"
                  className="h-full w-full object-cover object-top"
                />
                {/* Fade bottom */}
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-card to-transparent" />
              </div>
            </div>

            {/* Let's Connect */}
            <div className="lg:text-right">
              <h2 className="display-font text-xl font-bold uppercase tracking-wide text-white sm:text-2xl">
                Let&apos;s Connect
              </h2>
              <div className="mt-6 flex flex-wrap gap-3 lg:justify-end">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="social-btn flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-muted"
                  >
                    <s.Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
              <p className="mt-6 font-mono text-[10px] tracking-wider text-dim sm:text-[11px]">
                {"</ CODE IS MY CRAFT"}
                <br />
                {"DESIGN IS MY VOICE />"}
              </p>
            </div>
          </div>
        </div>

        {/* Footer bar */}
        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-[10px] uppercase tracking-[0.18em] text-dim sm:flex-row sm:text-[11px]">
          <span>© {new Date().getFullYear()} Creative Developer</span>
          <span className="font-mono normal-case tracking-wider">
            Built with precision &amp; passion
          </span>
        </div>
      </div>
    </section>
  );
}
