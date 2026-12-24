"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { EDITORIAL_EASE } from "./Reveal";

export function Hero() {
  return (
    <section
      id="home"
      className="film-grain relative overflow-hidden bg-obsidian pt-28 pb-16 text-ivory sm:pt-32 sm:pb-20 md:pt-36 md:pb-22"
    >
      {/* Subtle architectural grid lines */}
      <div
        aria-hidden="true"
        className="animated-grid pointer-events-none absolute inset-0"
      />

      {/* Restrained champagne-gold ambient light */}
      <div
        aria-hidden="true"
        className="ambient-light pointer-events-none absolute -top-28 right-[-4%] h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(198,169,114,0.12)_0%,rgba(198,169,114,0.03)_45%,transparent_75%)] blur-2xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-charcoal to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
          className="mb-6 inline-flex items-center gap-2.5 border border-ivory/12 bg-charcoal/80 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.24em] text-bone"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
          <span>{PROFILE.eyebrow}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.78, delay: 0.06, ease: EDITORIAL_EASE }}
          className="max-w-4xl font-serif text-[clamp(2.75rem,7vw,5.6rem)] leading-[0.96] tracking-[-0.028em] text-ivory"
        >
          I Build{" "}
          <em className="font-serif italic text-gold">Modern Websites</em> That
          Help Businesses{" "}
          <em className="font-serif italic text-gold-soft">Grow.</em>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.16, ease: EDITORIAL_EASE }}
          className="mt-6 max-w-2xl text-[15px] leading-[1.8] text-ash sm:text-base md:text-lg"
        >
          {PROFILE.heroIntro}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24, ease: EDITORIAL_EASE }}
          className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
        >
          <a
            href="#quote"
            className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-gold px-7 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-obsidian transition-colors duration-300 hover:bg-gold-soft"
          >
            <span>Get a Free Quote</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>
          <a
            href="#project"
            className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 border border-ivory/16 bg-charcoal/70 px-7 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-ivory transition-colors duration-300 hover:border-gold/55 hover:text-gold"
          >
            <span>View My Project</span>
            <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />
          </a>
          <a
            href="#contact"
            className="gold-link inline-flex min-h-[44px] items-center justify-center px-2 font-mono text-[11px] uppercase tracking-[0.2em] text-bone/85 transition-colors hover:text-gold sm:justify-start"
          >
            Let&apos;s Work Together
          </a>
        </motion.div>
      </div>
    </section>
  );
}
