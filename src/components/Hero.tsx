"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { EDITORIAL_EASE } from "./Reveal";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const spotlightY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 28]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="film-grain relative overflow-hidden bg-obsidian pt-28 pb-14 text-ivory sm:pt-32 sm:pb-16 md:pt-38 md:pb-20"
    >
      {/* Masked architectural grid */}
      <div
        aria-hidden="true"
        className="architectural-grid pointer-events-none absolute inset-0"
      />

      {/* Atmospheric volumetric champagne spotlight */}
      <motion.div
        aria-hidden="true"
        style={shouldReduceMotion ? undefined : { y: spotlightY }}
        className="studio-light pointer-events-none absolute -top-40 left-1/2 h-[38rem] w-[62rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(200,171,116,0.14)_0%,rgba(200,171,116,0.045)_38%,transparent_72%)] blur-3xl"
      />

      {/* Secondary cool-ivory edge sheen for studio depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(244,240,232,0.05)_0%,transparent_72%)] blur-2xl"
      />

      {/* Soft blend into Launch Offer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-obsidian to-transparent"
      />

      {/* Subtle frame ticks */}
      <div
        aria-hidden="true"
        className="pointer-events-none mx-auto hidden max-w-6xl px-8 lg:block"
      >
        <div className="relative">
          <span className="absolute -top-4 left-0 h-4 w-4 border-t border-l border-gold/30" />
          <span className="absolute -top-4 right-0 h-4 w-4 border-t border-r border-gold/30" />
        </div>
      </div>

      <motion.div
        style={shouldReduceMotion ? undefined : { y: copyY }}
        className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8"
      >
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
          className="mb-7 inline-flex items-center gap-3 border border-ivory/12 bg-surface/75 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.26em] text-bone backdrop-blur-md"
        >
          <span
            className="h-1.5 w-1.5 rotate-45 bg-gold"
            aria-hidden="true"
          />
          <span>{PROFILE.eyebrow}</span>
        </motion.div>

        {/* Expressive oversized editorial headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.08, ease: EDITORIAL_EASE }}
          className="max-w-5xl font-serif text-[clamp(3.15rem,8.4vw,6.9rem)] font-light leading-[0.9] tracking-[-0.03em] text-ivory"
        >
          I Build{" "}
          <em className="font-serif font-normal italic text-gold">
            Modern Websites
          </em>
          <br className="hidden sm:block" /> That Help Businesses{" "}
          <em className="font-serif font-normal italic text-gold-soft">
            Grow.
          </em>
        </motion.h1>

        {/* Editorial divider rule */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.95, delay: 0.22, ease: EDITORIAL_EASE }}
          style={{ transformOrigin: "left center" }}
          className="mt-8 h-px w-28 bg-gradient-to-r from-gold via-gold/50 to-transparent sm:w-40"
        />

        {/* Intro + CTAs side-by-side on large screens for tighter editorial rhythm */}
        <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.26, ease: EDITORIAL_EASE }}
            className="max-w-xl text-[15px] leading-[1.82] text-ash sm:text-[17px] lg:col-span-6"
          >
            {PROFILE.heroIntro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.68, delay: 0.34, ease: EDITORIAL_EASE }}
            className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 lg:col-span-6 lg:justify-end"
          >
            <a
              href="#quote"
              className="btn-gold group inline-flex min-h-[50px] items-center justify-center gap-2.5 px-7 py-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.2em]"
            >
              <span>Start an Enquiry</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href="#project"
              className="group inline-flex min-h-[50px] items-center justify-center gap-2.5 border border-ivory/18 bg-charcoal/70 px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-ivory backdrop-blur-md transition-all duration-300 hover:border-gold/55 hover:bg-surface hover:text-gold"
            >
              <span>View My Project</span>
              <ArrowDown
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href="#contact"
              className="gold-link inline-flex min-h-[44px] items-center justify-center px-1 font-mono text-[10px] uppercase tracking-[0.22em] text-bone/85 transition-colors hover:text-gold sm:justify-start"
            >
              Let&apos;s Work Together
            </a>
          </motion.div>
        </div>

        {/* Bottom Studio Ledger Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.85, delay: 0.44, ease: EDITORIAL_EASE }}
          className="mt-14 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-ivory/[0.08] pt-6 sm:grid-cols-4"
        >
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-smoke">
              Focus
            </p>
            <p className="mt-1.5 text-sm font-medium text-ivory">
              Business &amp; E-Commerce
            </p>
          </div>
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-smoke">
              Featured Demo
            </p>
            <p className="mt-1.5 text-sm font-medium text-gold">
              KLOTHÉ KÜHL
            </p>
          </div>
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-smoke">
              Education
            </p>
            <p className="mt-1.5 text-sm font-medium text-ivory">
              JIIT · CSE
            </p>
          </div>
          <div className="flex items-end justify-start sm:justify-end">
            <a
              href="#project"
              className="group inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-ash transition-colors hover:text-gold"
            >
              <span>Scroll</span>
              <span
                aria-hidden="true"
                className="relative h-7 w-px overflow-hidden bg-ivory/15"
              >
                <span className="scroll-cue-line absolute inset-0 bg-gold" />
              </span>
            </a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
