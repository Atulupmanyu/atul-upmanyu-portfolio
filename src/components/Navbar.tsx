"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, PROFILE } from "@/data/portfolio";
import { Magnetic } from "./MotionPrimitives";
import { EDITORIAL_EASE } from "./Reveal";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("#home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-ivory/[0.08] bg-obsidian/78 backdrop-blur-2xl"
            : "border-b border-transparent bg-gradient-to-b from-obsidian/85 to-transparent"
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 sm:px-8"
        >
          <a
            href="#home"
            className="group flex min-h-[44px] items-center gap-3.5"
          >
            <span className="relative flex h-9 w-9 items-center justify-center border border-gold/45 bg-charcoal/90 font-serif text-base font-medium tracking-tight text-ivory transition-all duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-obsidian">
              {PROFILE.monogram}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-ivory transition-colors group-hover:text-gold sm:text-[11px]">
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
                    className={`relative py-2 font-mono text-[10px] uppercase tracking-[0.22em] transition-colors duration-300 ${
                      isActive ? "text-violet" : "text-bone hover:text-ivory"
                    }`}
                  >
                    {link.label}
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
                        className="absolute inset-x-0 -bottom-0.5 h-px bg-gradient-to-r from-gold-deep via-gold to-gold-soft"
                      />
                    ) : null}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="hidden md:inline-flex">
            <Magnetic>
              <a
                href="#quote"
                className="btn-gold inline-flex min-h-[44px] items-center px-5 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em]"
              >
                Start an Enquiry
              </a>
            </Magnetic>
          </div>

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
      </motion.header>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-obsidian/98 px-6 pt-28 pb-10 text-ivory backdrop-blur-2xl md:hidden"
          >
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map((link, idx) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.38,
                    delay: 0.05 * idx,
                    ease: EDITORIAL_EASE,
                  }}
                >
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="group flex items-baseline gap-4 border-b border-ivory/[0.08] pb-4"
                  >
                    <span className="font-mono text-xs text-gold">
                      0{idx + 1}
                    </span>
                    <span className="font-serif text-5xl font-light tracking-tight text-ivory transition-colors group-hover:text-gold">
                      {link.label}
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>

            <a
              href="#quote"
              onClick={() => setMobileOpen(false)}
              className="btn-gold flex min-h-[50px] w-full items-center justify-center px-6 py-4 font-mono text-[11px] font-bold uppercase tracking-[0.2em]"
            >
              Start an Enquiry
            </a>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
