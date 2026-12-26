"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/**
 * Seamless scroll-driven atmospheric transition flowing from the dark charcoal
 * Featured Project section (#0b0e14) through warm charcoal, deep umber, muted
 * taupe, and warm stone into Services (#c1b39e -> #b5a58d -> #a99a83).
 *
 * Uses pure GPU-composited scroll parallax + SVG contour waves (zero WebGL
 * context cost) and degrades cleanly to a static gradient under reduced motion.
 */
export function DarkToWarmTransition() {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const waveShiftLeft = useTransform(scrollYProgress, [0, 1], [-36, 36]);
  const waveShiftRight = useTransform(scrollYProgress, [0, 1], [32, -32]);
  const glowY = useTransform(scrollYProgress, [0, 1], [-18, 22]);
  const glowOpacity = useTransform(
    scrollYProgress,
    [0.05, 0.5, 0.95],
    [0.35, 1, 0.5]
  );

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none relative z-[2] -mt-px -mb-12 h-[228px] w-full overflow-hidden sm:-mb-14 sm:h-[264px] md:-mb-16 md:h-[296px]"
    >
      {/* Matching muted warm taupe backing feathering past Services' top edge to prevent subpixel hairlines */}
      <div
        className="absolute inset-x-0 top-0 bottom-[42px] bg-[#c1b39e] sm:bottom-[50px] md:bottom-[58px] lg:bg-[linear-gradient(96deg,#c1b39e_0%,#bcac96_55%,#b8a891_100%)]"
        style={{
          maskImage:
            "linear-gradient(to bottom, #000 0%, #000 calc(100% - 6px), transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, #000 0%, #000 calc(100% - 6px), transparent 100%)",
        }}
      />

      {/* Subtle continuous film grain softening the upper dark blend */}
      <div
        className="absolute inset-x-0 top-0 h-3/5 opacity-[0.025]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")",
          backgroundRepeat: "repeat",
          backgroundSize: "220px 220px",
          maskImage: "linear-gradient(to bottom, #000 0%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, #000 0%, transparent 100%)",
        }}
      />

      {/* Primary smoothstep vertical gradient: cool charcoal -> warm charcoal -> muted taupe -> warm stone -> transparent */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(11,14,20,1) 0%, rgba(19,19,21,0.99) 12%, rgba(33,29,26,0.95) 26%, rgba(56,48,41,0.86) 42%, rgba(92,79,66,0.68) 58%, rgba(132,117,98,0.46) 74%, rgba(166,151,130,0.24) 86%, rgba(186,171,150,0.08) 95%, rgba(193,179,158,0) 100%)",
        }}
      />

      {/* Scroll-driven soft atmospheric champagne horizon glow */}
      <motion.div
        style={
          shouldReduceMotion ? undefined : { y: glowY, opacity: glowOpacity }
        }
        className="absolute inset-0 will-change-transform"
      >
        <div
          className="h-full w-full"
          style={{
            background:
              "radial-gradient(ellipse 84% 42% at 52% 48%, rgba(213,189,154,0.2) 0%, rgba(56,217,245,0.05) 36%, rgba(146,129,110,0.05) 58%, transparent 82%)",
          }}
        />
      </motion.div>

      {/* Scroll-parallaxed fine silk horizon contour lines */}
      <motion.svg
        viewBox="0 0 1440 220"
        fill="none"
        preserveAspectRatio="none"
        style={shouldReduceMotion ? undefined : { x: waveShiftLeft }}
        className="absolute inset-x-[-4%] top-[24%] h-[58%] w-[108%] opacity-45 will-change-transform"
      >
        <path
          d="M0 120 C 320 55, 680 185, 1060 95 C 1240 52, 1360 88, 1440 78"
          stroke="rgba(213,189,154,0.34)"
          strokeWidth="1"
        />
      </motion.svg>
      <motion.svg
        viewBox="0 0 1440 220"
        fill="none"
        preserveAspectRatio="none"
        style={shouldReduceMotion ? undefined : { x: waveShiftRight }}
        className="absolute inset-x-[-4%] top-[34%] h-[54%] w-[108%] opacity-30 will-change-transform"
      >
        <path
          d="M0 95 C 290 165, 760 40, 1120 135 C 1280 172, 1380 120, 1440 112"
          stroke="rgba(165,233,255,0.26)"
          strokeWidth="0.9"
        />
      </motion.svg>
    </div>
  );
}
