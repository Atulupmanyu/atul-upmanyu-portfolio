"use client";

import { ArrowUp, ArrowUpRight } from "lucide-react";
import { CONTACT, NAV_LINKS, PROFILE } from "@/data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-ivory/[0.08] bg-void py-10 text-ivory">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-ivory/[0.08] pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-gold">
              {PROFILE.role}
            </p>
            <p className="mt-2 font-serif text-4xl tracking-[-0.02em] text-ivory sm:text-5xl">
              {PROFILE.name}
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="group luxury-card inline-flex min-h-[44px] w-fit items-center gap-2.5 px-4 font-mono text-[10px] uppercase tracking-[0.2em] text-ivory transition-colors hover:text-gold"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
            <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="gold-link font-mono text-[10px] uppercase tracking-[0.2em] text-ash transition-colors hover:text-ivory"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <span className="hidden h-3 w-px bg-ivory/15 sm:inline-block" aria-hidden="true" />

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {CONTACT.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.18em] text-bone/80 transition-colors hover:text-gold"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-smoke">
            © {year} {PROFILE.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
