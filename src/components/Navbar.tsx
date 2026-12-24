"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, PROFILE } from "@/data/portfolio";
import { EDITORIAL_EASE } from "./Reveal";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("#home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const elements = NAV_LINKS.map((link) =>
      document.getElementById(link.href.slice(1))
    ).filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    if (mobileOpen) window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-400 ${
          scrolled
            ? "border-b border-ivory/[0.08] bg-obsidian/86 backdrop-blur-xl"
            : "border-b border-transparent bg-gradient-to-b from-obsidian/80 to-transparent"
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-17 max-w-6xl items-center justify-between px-5 sm:px-8"
        >
          <a
            href="#home"
            className="group flex min-h-[44px] items-center gap-3"
          >
            <span className="flex h-8 w-8 items-center justify-center border border-gold/45 bg-charcoal font-serif text-sm tracking-tight text-ivory transition-colors duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-obsidian">
              {PROFILE.monogram}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-ivory transition-colors group-hover:text-gold-soft sm:text-[11px]">
              {PROFILE.name}
            </span>
          </a>

          <ul className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] transition-colors duration-300 ${
                      isActive ? "text-gold" : "text-ash hover:text-gold-soft"
                    }`}
                  >
                    {link.label}
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                        className="absolute inset-x-0 -bottom-0.5 h-px bg-gold"
                      />
                    ) : null}
                  </a>
                </li>
              );
            })}
          </ul>

          <a
            href="#quote"
            className="hidden min-h-[44px] items-center border border-gold/55 bg-gold/[0.08] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-gold-soft transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-obsidian md:inline-flex"
          >
            Get a Free Quote
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-11 w-11 items-center justify-center border border-ivory/15 bg-charcoal/90 text-ivory transition-colors hover:border-gold/55 hover:text-gold md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-obsidian/98 px-6 pt-28 pb-10 text-ivory backdrop-blur-2xl md:hidden"
          >
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map((link, idx) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="group flex items-baseline gap-4 border-b border-ivory/[0.08] pb-4"
                  >
                    <span className="font-mono text-xs text-gold">
                      0{idx + 1}
                    </span>
                    <span className="font-serif text-4xl tracking-tight text-ivory transition-colors group-hover:text-gold">
                      {link.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <a
              href="#quote"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[48px] w-full items-center justify-center bg-gold px-6 py-4 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-obsidian transition-colors hover:bg-gold-soft"
            >
              Get a Free Quote
            </a>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
