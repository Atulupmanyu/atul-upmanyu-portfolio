"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { EDITORIAL_EASE } from "./Reveal";

const PARTICLES = [
  { top: "18%", left: "12%", delay: "0s", size: "h-1 w-1" },
  { top: "28%", left: "48%", delay: "2.1s", size: "h-1 w-1" },
  { top: "64%", left: "8%", delay: "4.3s", size: "h-1.5 w-1.5" },
  { top: "76%", left: "58%", delay: "1.4s", size: "h-1 w-1" },
  { top: "16%", left: "84%", delay: "3.2s", size: "h-1.5 w-1.5" },
  { top: "52%", left: "92%", delay: "5.0s", size: "h-1 w-1" },
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const sculptureY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 22]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="film-grain relative flex min-h-[92svh] flex-col justify-between overflow-hidden bg-obsidian pt-28 pb-14 text-ivory sm:pt-32 md:pt-36 md:pb-16"
    >
      {/* Masked architectural grid */}
      <div
        aria-hidden="true"
        className="architectural-grid pointer-events-none absolute inset-0"
      />

      {/* Layered violet & electric-blue ambient radial glows (softened for text focus) */}
      <div
        aria-hidden="true"
        className="studio-light pointer-events-none absolute -top-28 right-[-8%] h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.13)_0%,rgba(59,130,246,0.06)_42%,transparent_72%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-16%] left-[-10%] h-[28rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.09)_0%,rgba(139,92,246,0.035)_45%,transparent_75%)] blur-3xl"
      />

      {/* Subtle diagonal studio light beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 h-[140%] w-64 rotate-[28deg] bg-gradient-to-b from-silver/[0.035] via-violet/[0.025] to-transparent blur-2xl"
      />

      {/* Floating ambient starlight particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden sm:block">
        {PARTICLES.map((p, idx) => (
          <span
            key={idx}
            style={{ top: p.top, left: p.left, animationDelay: p.delay }}
            className={`particle-dot absolute rounded-full bg-gold-soft/55 ${p.size}`}
          />
        ))}
      </div>

      {/* Subtle orbital rings pushed right for breathing space around headline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[52%] right-[-14%] hidden h-[38rem] w-[38rem] -translate-y-1/2 items-center justify-center lg:flex xl:right-[-8%]"
      >
        <svg
          viewBox="0 0 600 600"
          fill="none"
          className="orbital-spin absolute h-full w-full opacity-22"
        >
          <circle
            cx="300"
            cy="300"
            r="260"
            stroke="url(#hero-orbit-1)"
            strokeWidth="0.9"
            strokeDasharray="6 10"
          />
          <defs>
            <linearGradient id="hero-orbit-1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="50%" stopColor="#e2e6ff" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
          </defs>
        </svg>
        <svg
          viewBox="0 0 600 600"
          fill="none"
          className="orbital-spin-reverse absolute h-[76%] w-[76%] opacity-18"
        >
          <ellipse
            cx="300"
            cy="300"
            rx="280"
            ry="150"
            stroke="#c7d2fe"
            strokeWidth="0.7"
          />
        </svg>
      </div>

      {/* Refined Abstract 3D Liquid Chrome Sculpture — softer, lighter, shifted right */}
      <motion.div
        aria-hidden="true"
        style={shouldReduceMotion ? undefined : { y: sculptureY }}
        className="pointer-events-none absolute top-[56%] right-[-28%] h-[21rem] w-[32rem] -translate-y-1/2 opacity-30 sm:top-[54%] sm:right-[-20%] sm:h-[27rem] sm:w-[40rem] sm:opacity-44 lg:top-[52%] lg:right-[-11%] lg:h-[33rem] lg:w-[49rem] lg:opacity-62 xl:right-[-5%]"
      >
        <div className="sculpture-float relative h-full w-full">
          <Image
            src="/images/hero-chrome.jpg"
            alt=""
            fill
            preload
            fetchPriority="high"
            sizes="(max-width: 640px) 512px, (max-width: 1024px) 640px, 784px"
            className="chrome-blend object-contain brightness-[0.82] contrast-[0.92] saturate-[0.82]"
          />
        </div>
      </motion.div>

      {/* Dark text-protection scrim keeping headline the unmistakable focal point */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-obsidian/96 via-obsidian/78 to-obsidian/18"
      />

      {/* Main Content */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: copyY }}
        className="relative z-10 mx-auto my-auto w-full max-w-6xl px-5 sm:px-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
          className="mb-7 inline-flex items-center gap-3 border border-silver/15 bg-surface/65 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.26em] text-bone backdrop-blur-xl"
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-violet to-electric shadow-[0_0_8px_rgba(139,92,246,0.9)]"
            aria-hidden="true"
          />
          <span>{PROFILE.eyebrow}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.88, delay: 0.08, ease: EDITORIAL_EASE }}
          className="max-w-4xl font-serif text-[clamp(3.15rem,8.4vw,6.8rem)] font-light leading-[0.9] tracking-[-0.03em] text-ivory drop-shadow-[0_10px_28px_rgba(0,0,0,0.75)]"
        >
          I Build{" "}
          <em className="font-serif font-normal italic text-gold">
            Modern Websites
          </em>{" "}
          That Help Businesses{" "}
          <em className="font-serif font-normal italic text-gold">Grow.</em>
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, delay: 0.22, ease: EDITORIAL_EASE }}
          style={{ transformOrigin: "left center" }}
          className="mt-8 h-px w-32 bg-gradient-to-r from-violet via-electric to-transparent sm:w-44"
        />

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.26, ease: EDITORIAL_EASE }}
          className="mt-6 max-w-xl text-[15px] leading-[1.82] text-bone sm:text-[17px]"
        >
          {PROFILE.heroIntro}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.68, delay: 0.34, ease: EDITORIAL_EASE }}
          className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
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
            className="group inline-flex min-h-[50px] items-center justify-center gap-2.5 border border-silver/20 bg-surface/60 px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-ivory backdrop-blur-xl transition-all duration-300 hover:border-violet/60 hover:bg-surface-elevated/80 hover:text-gold-soft"
          >
            <span>View My Project</span>
            <ArrowDown
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </a>
          <a
            href="#contact"
            className="gold-link inline-flex min-h-[44px] items-center justify-center px-1 font-mono text-[10px] uppercase tracking-[0.22em] text-violet transition-colors hover:text-gold-soft sm:justify-start"
          >
            Let&apos;s Work Together
          </a>
        </motion.div>
      </motion.div>

      {/* Bottom Studio Ledger Strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.85, delay: 0.44, ease: EDITORIAL_EASE }}
        className="relative z-10 mx-auto mt-14 w-full max-w-6xl px-5 sm:px-8"
      >
        <div className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-silver/12 pt-6 sm:grid-cols-4">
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
              className="group inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-ash transition-colors hover:text-ivory"
            >
              <span>Scroll</span>
              <span
                aria-hidden="true"
                className="relative h-7 w-px overflow-hidden bg-silver/20"
              >
                <span className="scroll-cue-line absolute inset-0 bg-gradient-to-b from-violet via-electric to-gold-soft" />
              </span>
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
