"use client";

import { useId, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

interface SectionDividerProps {
  flip?: boolean;
}

/** Scroll-reactive curved gradient wave divider creating smooth transitions between major sections. */
export function SectionDivider({ flip = false }: SectionDividerProps) {
  const id = useId();
  const mainId = `divider-main-${id}`;
  const softId = `divider-soft-${id}`;
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const lineScale = useTransform(scrollYProgress, [0.05, 0.55], [0.25, 1]);
  const glowOpacity = useTransform(scrollYProgress, [0.1, 0.5, 0.9], [0.2, 1, 0.35]);
  const driftX = useTransform(scrollYProgress, [0, 1], flip ? [24, -24] : [-24, 24]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none relative -my-px h-14 w-full overflow-hidden bg-obsidian sm:h-20"
    >
      <motion.div
        style={
          shouldReduceMotion
            ? undefined
            : { opacity: glowOpacity, x: driftX }
        }
        className="absolute inset-x-0 top-1/2 h-16 -translate-y-1/2 bg-[radial-gradient(ellipse_55%_100%_at_50%_50%,rgba(56,217,245,0.14)_0%,rgba(213,189,154,0.08)_44%,transparent_75%)] blur-xl will-change-transform"
      />
      <motion.svg
        viewBox="0 0 1440 80"
        fill="none"
        preserveAspectRatio="none"
        style={
          shouldReduceMotion
            ? undefined
            : { scaleX: lineScale, transformOrigin: "center center" }
        }
        className="relative h-full w-full will-change-transform"
      >
        <defs>
          <linearGradient id={mainId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(212,216,232,0)" />
            <stop offset="28%" stopColor="rgba(56,217,245,0.44)" />
            <stop offset="50%" stopColor="rgba(216,226,236,0.72)" />
            <stop offset="72%" stopColor="rgba(213,189,154,0.46)" />
            <stop offset="100%" stopColor="rgba(212,216,232,0)" />
          </linearGradient>
          <linearGradient id={softId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(212,216,232,0)" />
            <stop offset="50%" stopColor="rgba(165,233,255,0.3)" />
            <stop offset="100%" stopColor="rgba(212,216,232,0)" />
          </linearGradient>
        </defs>
        <g transform={flip ? "translate(1440, 0) scale(-1, 1)" : undefined}>
          <path
            d="M0 44 C 360 10, 1080 76, 1440 36"
            stroke={`url(#${mainId})`}
            strokeWidth="1.2"
          />
          <path
            d="M0 54 C 420 22, 1020 82, 1440 48"
            stroke={`url(#${softId})`}
            strokeWidth="0.9"
          />
        </g>
      </motion.svg>
    </div>
  );
}
