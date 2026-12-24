"use client";

import { ArrowUp, ArrowUpRight } from "lucide-react";
import { CONTACT, NAV_LINKS, PROFILE } from "@/data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-silver/12 bg-void pt-16 pb-10 text-ivory sm:pt-22">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet/60 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-48 w-[42rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(56,217,245,0.1)_0%,rgba(165,233,255,0.05)_45%,transparent_75%)] blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-ivory/[0.08] pb-12 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-gold">
              {PROFILE.role}
            </p>
            <p className="mt-3 font-serif text-[clamp(3.2rem,9.5vw,6.8rem)] font-light leading-[0.88] tracking-[-0.03em] text-ivory">
              {PROFILE.name}
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="group luxury-card inline-flex min-h-[46px] w-fit items-center gap-3 px-5 font-mono text-[10px] uppercase tracking-[0.22em] text-ivory transition-colors hover:text-gold"
          >
            <span>Back to top</span>
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap gap-x-5 gap-y-2"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="gold-link font-mono text-[10px] uppercase tracking-[0.22em] text-ash transition-colors hover:text-ivory"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <span
              className="hidden h-3 w-px bg-ivory/15 sm:inline-block"
              aria-hidden="true"
            />

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {CONTACT.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.18em] text-violet transition-colors hover:text-gold-soft"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-smoke">
            © {year} {PROFILE.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
