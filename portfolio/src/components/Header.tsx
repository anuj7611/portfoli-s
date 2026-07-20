import { Sparkle } from "./Icons";

export function Header() {
  return (
    <header className="relative z-20 flex items-center justify-between px-5 pt-6 sm:px-8 lg:px-12 xl:px-16">
      <div className="flex items-center gap-3">
        <span className="h-px w-6 bg-purple-soft/70 sm:w-8" aria-hidden />
        <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-muted sm:text-xs">
          Creative Developer
        </span>
      </div>
      <div className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.22em] text-muted sm:text-xs">
        <span className="hidden sm:inline">Available for Freelance</span>
        <span className="sm:hidden">Available</span>
        <Sparkle className="h-3.5 w-3.5 text-purple-soft" />
      </div>
    </header>
  );
}
