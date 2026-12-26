"use client";

import { useRef, type MouseEvent } from "react";
import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { EditorialBackdrop } from "./EditorialBackdrop";
import { Magnetic } from "./MotionPrimitives";
import { MagneticText, MagneticTextGroup } from "./MagneticText";
import { Particles } from "./Particles";
import { EDITORIAL_EASE } from "./Reveal";
import { ShinyText } from "./ShinyText";
import { Silk } from "./Silk";
import { useMotionTier, useNearViewport } from "@/lib/useMotionTier";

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
  const { allowWebGL, dpr } = useMotionTier();
  const isNearHero = useNearViewport(sectionRef, "260px 0px", true);

  // Scroll-linked parallax
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const sculptureScrollY = useTransform(scrollYProgress, [0, 1], [0, 62]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 24]);

  // Subtle mouse-responsive parallax & dynamic specular lighting
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 70, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 70, damping: 20 });
  const lightX = useMotionValue(68);
  const lightY = useMotionValue(48);
  const smoothLightX = useSpring(lightX, { stiffness: 80, damping: 22 });
  const smoothLightY = useSpring(lightY, { stiffness: 80, damping: 22 });
  const sculptureLight = useMotionTemplate`radial-gradient(520px circle at ${smoothLightX}% ${smoothLightY}%, rgba(243,235,221,0.12) 0%, rgba(213,189,154,0.08) 28%, rgba(56,217,245,0.03) 52%, transparent 74%)`;

  const sculptureX = useTransform(smoothX, [-1, 1], [-18, 18]);
  const sculptureMouseY = useTransform(smoothY, [-1, 1], [-14, 14]);
  const orbitX = useTransform(smoothX, [-1, 1], [12, -12]);
  const orbitY = useTransform(smoothY, [-1, 1], [10, -10]);
  const glowX = useTransform(smoothX, [-1, 1], [-22, 22]);
  const glowY = useTransform(smoothY, [-1, 1], [-18, 18]);

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (shouldReduceMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    pointerX.set(px * 2 - 1);
    pointerY.set(py * 2 - 1);
    lightX.set(px * 100);
    lightY.set(py * 100);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
    lightX.set(68);
    lightY.set(48);
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="film-grain relative flex min-h-[92svh] flex-col justify-between overflow-hidden bg-obsidian pt-28 pb-14 text-ivory sm:pt-32 md:pt-36 md:pb-16"
    >
      {/* Subtle ambient WebGL silk depth layer (reduced-motion & mobile safe, unmounted offscreen) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.22]"
      >
        {isNearHero ? (
          <Silk
            color="#0a131c"
            sheenColor="#d5bd9a"
            speed={1.6}
            scale={1.35}
            depth={0.62}
            sheen={0.34}
            glow={0.18}
            noiseIntensity={0.75}
            fade={0.2}
            clickRipple={false}
            mouseInteraction={!shouldReduceMotion}
            interactionStrength={0.65}
            paused={Boolean(shouldReduceMotion)}
            intro={false}
            dpr={dpr}
          />
        ) : null}
      </div>

      {/* Interactive champagne & cyan 3D particles (desktop WebGL2 only; static dots fallback on mobile/reduced-motion) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
      >
        <Particles
          particleCount={68}
          particleSpread={10}
          speed={0.075}
          particleColors={["#d5bd9a", "#38d9f5", "#f5f9fc"]}
          particleBaseSize={66}
          sizeRandomness={0.9}
          glow={0.45}
          twinkle={0.38}
          connections
          connectionDistance={132}
          hoverEffect="repel"
          hoverRadius={155}
          particleHoverFactor={0.75}
          clickBurst={false}
          opacity={0.62}
          pixelRatio={dpr}
          paused={Boolean(shouldReduceMotion)}
        />
      </div>

      {/* Masked architectural grid */}
      <div
        aria-hidden="true"
        className="architectural-grid pointer-events-none absolute inset-0"
      />

      <EditorialBackdrop variant="hero" />

      {/* Subtle warm champagne & bronze ambient radial glows */}
      <motion.div
        aria-hidden="true"
        style={shouldReduceMotion ? undefined : { x: glowX, y: glowY }}
        className="studio-light pointer-events-none absolute -top-28 right-[-8%] h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle,rgba(213,189,154,0.14)_0%,rgba(162,126,76,0.06)_42%,transparent_74%)] blur-3xl"
      />
      {!shouldReduceMotion ? (
        <motion.div
          aria-hidden="true"
          style={{ background: sculptureLight }}
          className="pointer-events-none absolute inset-0 z-[2]"
        />
      ) : null}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-16%] left-[-10%] h-[28rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(168,132,82,0.08)_0%,rgba(213,189,154,0.03)_46%,transparent_75%)] blur-3xl"
      />

      {/* Subtle diagonal warm metallic light reflection sweep */}
      {!shouldReduceMotion ? (
        <motion.div
          aria-hidden="true"
          animate={{ x: ["-30%", "140%"], opacity: [0, 0.55, 0] }}
          transition={{
            duration: 9,
            repeat: Infinity,
            repeatDelay: 4,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute -top-32 left-0 h-[145%] w-72 rotate-[26deg] bg-gradient-to-b from-[#f3ebdd]/[0.06] via-[#d5bd9a]/[0.05] to-transparent blur-2xl"
        />
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 left-1/4 h-[140%] w-64 rotate-[28deg] bg-gradient-to-b from-[#f3ebdd]/[0.04] via-[#d5bd9a]/[0.025] to-transparent blur-2xl"
        />
      )}

      {/* Lightweight CSS starlight fallback on mobile / low-end / reduced-motion (avoids duplicating WebGL particles on desktop) */}
      {!allowWebGL ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden sm:block"
        >
          {PARTICLES.map((p, idx) => (
            <span
              key={idx}
              style={{ top: p.top, left: p.left, animationDelay: p.delay }}
              className={`particle-dot absolute rounded-full bg-[#d5bd9a]/60 ${p.size}`}
            />
          ))}
        </div>
      ) : null}

      {/* Subtle orbital rings with counter-parallax */}
      <motion.div
        aria-hidden="true"
        style={shouldReduceMotion ? undefined : { x: orbitX, y: orbitY }}
        className="pointer-events-none absolute top-[52%] right-[-14%] hidden h-[38rem] w-[38rem] -translate-y-1/2 items-center justify-center lg:flex xl:right-[-8%]"
      >
        <svg
          viewBox="0 0 600 600"
          fill="none"
          className="orbital-spin absolute h-full w-full opacity-24"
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
              <stop offset="0%" stopColor="#8c6d46" />
              <stop offset="50%" stopColor="#f3ebdd" />
              <stop offset="100%" stopColor="#d5bd9a" />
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
            stroke="#d5bd9a"
            strokeWidth="0.7"
          />
        </svg>
      </motion.div>

      {/* Exact Hero 3D Sculpture — champagne/bronze + scroll & mouse parallax */}
      <motion.div
        aria-hidden="true"
        style={shouldReduceMotion ? undefined : { y: sculptureScrollY }}
        className="pointer-events-none absolute top-[56%] right-[-28%] h-[21rem] w-[32rem] -translate-y-1/2 opacity-34 sm:top-[54%] sm:right-[-20%] sm:h-[27rem] sm:w-[40rem] sm:opacity-48 lg:top-[52%] lg:right-[-11%] lg:h-[33rem] lg:w-[49rem] lg:opacity-68 xl:right-[-5%]"
      >
        <motion.div
          style={shouldReduceMotion ? undefined : { x: sculptureX, y: sculptureMouseY }}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.25, ease: EDITORIAL_EASE }}
          className="h-full w-full"
        >
          <div className="sculpture-float relative h-full w-full">
            <Image
              src="/images/hero-chrome.jpg"
              alt=""
              fill
              preload
              fetchPriority="high"
              sizes="(max-width: 640px) 512px, (max-width: 1024px) 640px, 784px"
              style={{
                filter:
                  "grayscale(1) sepia(0.58) hue-rotate(-6deg) saturate(0.9) brightness(0.8) contrast(1.16)",
              }}
              className="chrome-blend object-contain"
            />
          </div>
        </motion.div>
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
          transition={{ duration: 0.62, ease: EDITORIAL_EASE }}
          className="mb-7 inline-flex items-center gap-3 border border-silver/15 bg-surface/65 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.26em] text-bone backdrop-blur-xl"
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#d5bd9a] shadow-[0_0_8px_rgba(213,189,154,0.75)]"
            aria-hidden="true"
          />
          <span>{PROFILE.eyebrow}</span>
        </motion.div>

        {/* Letter-by-letter masked reveal + interactive magnetic magnification */}
        <h1 className="max-w-4xl font-serif text-[clamp(3.15rem,8.4vw,6.8rem)] font-light leading-[0.9] tracking-[-0.03em] text-ivory drop-shadow-[0_10px_28px_rgba(0,0,0,0.75)]">
          <MagneticTextGroup radius={146} maxScale={1.34} lift={8}>
            <MagneticText
              text="I Build"
              baseColor="#f5f9fc"
              activeColor="#d5bd9a"
              reveal
              delayOffset={0.12}
              stagger={0.024}
            />{" "}
            <em className="font-serif font-normal italic text-[#d5bd9a]">
              <MagneticText
                text="Modern Websites"
                baseColor="#d5bd9a"
                activeColor="#f6ead4"
                reveal
                delayOffset={0.26}
                stagger={0.02}
              />
            </em>{" "}
            <MagneticText
              text="That Help Businesses"
              baseColor="#f5f9fc"
              activeColor="#d5bd9a"
              reveal
              delayOffset={0.5}
              stagger={0.018}
            />{" "}
            <em className="font-serif font-normal italic text-[#d5bd9a]">
              <MagneticText
                text="Grow."
                baseColor="#d5bd9a"
                activeColor="#f6ead4"
                reveal
                delayOffset={0.78}
                stagger={0.028}
              />
            </em>
          </MagneticTextGroup>
        </h1>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.95, delay: 0.62, ease: EDITORIAL_EASE }}
          style={{ transformOrigin: "left center" }}
          className="mt-8 h-px w-32 bg-gradient-to-r from-[#d5bd9a] via-[#a38357] to-transparent sm:w-44"
        />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.74, ease: EDITORIAL_EASE }}
          className="mt-6 max-w-xl text-[15px] leading-[1.82] text-bone sm:text-[17px]"
        >
          {PROFILE.heroIntro}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.68, delay: 0.88, ease: EDITORIAL_EASE }}
          className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
        >
          <Magnetic className="w-full sm:w-auto">
            <motion.a
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              href="#quote"
              className="btn-gold group inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 px-7 py-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.2em] sm:w-auto"
            >
              <span>Start an Enquiry</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </motion.a>
          </Magnetic>
          <Magnetic className="w-full sm:w-auto">
            <motion.a
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              href="#project"
              className="group inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 border border-silver/20 bg-surface/60 px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-ivory backdrop-blur-xl transition-all duration-300 hover:border-[#d5bd9a]/60 hover:bg-surface-elevated/80 hover:text-[#f3ebdd] sm:w-auto"
            >
              <span>View My Project</span>
              <ArrowDown
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </motion.a>
          </Magnetic>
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
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 1.0, ease: EDITORIAL_EASE }}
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
            <p className="mt-1.5 text-sm font-medium text-[#d5bd9a]">
              <ShinyText
                text="KLOTHÉ KÜHL"
                color="#d5bd9a"
                shineColor="#fff8ec"
                speed={3.6}
                delay={3.4}
                shineWidth={55}
              />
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
              className="group inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-ash transition-colors hover:text-[#f3ebdd]"
            >
              <span>Scroll</span>
              <span
                aria-hidden="true"
                className="relative h-7 w-px overflow-hidden bg-[#f3ebdd]/20"
              >
                <span className="scroll-cue-line absolute inset-0 bg-gradient-to-b from-[#d5bd9a] via-[#f3ebdd] to-[#8c6d46]" />
              </span>
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
