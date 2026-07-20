import { useEffect } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { WhatIDo } from "./components/WhatIDo";
import { FeaturedProjects } from "./components/FeaturedProjects";
import { ToolkitProcess } from "./components/ToolkitProcess";
import { Contact } from "./components/Contact";

function useGlobalReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );

    const observeAll = () => {
      document.querySelectorAll(".reveal:not(.visible)").forEach((el) => {
        observer.observe(el);
      });
    };

    observeAll();

    // Re-observe after short delay for any late mounts
    const t = window.setTimeout(observeAll, 100);

    return () => {
      observer.disconnect();
      window.clearTimeout(t);
    };
  }, []);
}

export default function App() {
  useGlobalReveal();

  return (
    <div className="noise relative min-h-screen bg-bg text-text">
      {/* Top ambient gradient */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[700px] bg-[radial-gradient(ellipse_80%_50%_at_70%_0%,rgba(109,74,255,0.18),transparent_70%)]"
        aria-hidden
      />

      <Header />
      <main>
        <Hero />

        {/* Divider line */}
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        </div>

        <WhatIDo />

        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        </div>

        <FeaturedProjects />

        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        </div>

        <ToolkitProcess />

        <Contact />
      </main>
    </div>
  );
}
