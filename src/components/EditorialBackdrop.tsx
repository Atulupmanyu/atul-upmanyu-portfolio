"use client";

import { useEffect, useId, useSyncExternalStore } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

const FINE_POINTER_QUERY = "(pointer: fine) and (hover: hover)";

function subscribeFinePointer(callback: () => void) {
  if (typeof window === "undefined" || !window.matchMedia) {
    return () => {};
  }
  const media = window.matchMedia(FINE_POINTER_QUERY);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getFinePointerSnapshot() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia(FINE_POINTER_QUERY).matches;
}

function getServerSnapshot() {
  return false;
}

/** Shared lightweight mouse-parallax values (fine pointer + reduced-motion safe). */
function useEditorialParallax(intensity = 18) {
  const isFinePointer = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    getServerSnapshot
  );
  const shouldReduceMotion = useReducedMotion();
  const enabled = isFinePointer && !shouldReduceMotion;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 45, damping: 20, mass: 0.9 });
  const smoothY = useSpring(rawY, { stiffness: 45, damping: 20, mass: 0.9 });

  const x = useTransform(smoothX, [-1, 1], [-intensity, intensity]);
  const y = useTransform(smoothY, [-1, 1], [-intensity * 0.65, intensity * 0.65]);
  const counterX = useTransform(smoothX, [-1, 1], [intensity * 0.75, -intensity * 0.75]);
  const counterY = useTransform(smoothY, [-1, 1], [intensity * 0.5, -intensity * 0.5]);

  useEffect(() => {
    if (!enabled) return;
    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      rawX.set((event.clientX / w) * 2 - 1);
      rawY.set((event.clientY / h) * 2 - 1);
    };
    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, [enabled, rawX, rawY]);

  return { enabled, x, y, counterX, counterY };
}

/** Crisp Swiss print registration crosshair mark. */
function RegistrationMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      className={`h-6 w-6 ${className}`}
      aria-hidden="true"
    >
      <circle cx="14" cy="14" r="6.5" stroke="currentColor" strokeWidth="0.7" />
      <line x1="14" y1="0" x2="14" y2="28" stroke="currentColor" strokeWidth="0.7" />
      <line x1="0" y1="14" x2="28" y2="14" stroke="currentColor" strokeWidth="0.7" />
    </svg>
  );
}

export type EditorialBackdropVariant =
  | "hero"
  | "offer"
  | "project"
  | "services"
  | "enquiry"
  | "contact"
  | "footer";

interface EditorialBackdropProps {
  variant: EditorialBackdropVariant;
}

/**
 * Unconventional printed-editorial background system blending luxury fashion
 * print artifacts (oversized distorted letterforms, registration marks, halftone
 * screens, engraved hatch patterns) with futuristic digital chrome & orbital geometry.
 * Each section receives a distinct, restrained composition protecting text readability.
 */
export function EditorialBackdrop({ variant }: EditorialBackdropProps) {
  const uid = useId().replace(/:/g, "");
  const parallax = useEditorialParallax(
    variant === "hero" || variant === "project" ? 20 : 14
  );

  const motionLayerStyle = parallax.enabled
    ? { x: parallax.x, y: parallax.y }
    : undefined;
  const counterLayerStyle = parallax.enabled
    ? { x: parallax.counterX, y: parallax.counterY }
    : undefined;

  if (variant === "hero") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none overflow-hidden"
      >
        {/* Subtle halftone dot screen fading out from lower-left */}
        <div
          className="absolute bottom-0 left-0 h-[55%] w-[58%] opacity-[0.14]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(213,189,154,0.85) 1px, transparent 1px)",
            backgroundSize: "10px 10px",
            maskImage:
              "radial-gradient(ellipse 85% 85% at 10% 95%, #000 0%, transparent 72%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 85% at 10% 95%, #000 0%, transparent 72%)",
          }}
        />

        {/* Giant distorted outlined editorial masthead letterforms bleeding past right/bottom */}
        <motion.div
          style={counterLayerStyle}
          className="absolute -bottom-8 left-[-3%] hidden origin-bottom-left md:block will-change-transform"
        >
          <span
            className="block font-tech text-[clamp(8rem,20vw,19rem)] font-bold leading-[0.76] tracking-[-0.08em] text-transparent"
            style={{
              WebkitTextStroke: "1px rgba(213, 189, 154, 0.11)",
              transform: "scaleX(1.22) skewX(-9deg)",
            }}
          >
            AURER
          </span>
        </motion.div>

        {/* Vertical specimen index spine along far right */}
        <div className="absolute top-28 right-4 hidden flex-col items-center gap-4 text-[#d5bd9a]/30 xl:flex">
          <RegistrationMark className="text-[#d5bd9a]/40" />
          <span className="font-mono text-[9px] uppercase tracking-[0.42em] [writing-mode:vertical-rl]">
            Vol. 01 · Digital Studio
          </span>
          <span className="h-14 w-px bg-gradient-to-b from-[#d5bd9a]/40 via-[#38d9f5]/25 to-transparent" />
        </div>

        {/* Left corner print crop mark */}
        <div className="absolute top-24 left-5 hidden text-[#d5bd9a]/28 lg:block">
          <RegistrationMark />
        </div>
      </div>
    );
  }

  if (variant === "offer") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none overflow-hidden"
      >
        {/* Fine diagonal engraved ruled pattern */}
        <div
          className="absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(-38deg, rgba(213,189,154,0.22) 0px, rgba(213,189,154,0.22) 1px, transparent 1px, transparent 22px)",
            maskImage:
              "linear-gradient(to right, #000 0%, transparent 28%, transparent 72%, #000 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, #000 0%, transparent 28%, transparent 72%, #000 100%)",
          }}
        />

        {/* Skewed oversized risograph-offset wordmark */}
        <motion.div
          style={motionLayerStyle}
          className="absolute top-1/2 -left-6 -translate-y-1/2 will-change-transform"
        >
          <span
            className="block font-serif text-[clamp(5.5rem,14vw,12rem)] italic font-light leading-none tracking-[-0.04em] text-transparent"
            style={{
              WebkitTextStroke: "1px rgba(56, 217, 245, 0.12)",
              transform: "skewX(-12deg)",
            }}
          >
            EDITION
          </span>
        </motion.div>

        <div className="absolute right-6 bottom-3 hidden text-[#d5bd9a]/28 lg:block">
          <RegistrationMark />
        </div>
      </div>
    );
  }

  if (variant === "project") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to bottom, #000 0%, #000 84%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, #000 0%, #000 84%, transparent 100%)",
        }}
      >
        {/* Repurposed 3D chrome Mobius sculpture — cool silver & subtle cyan tint */}
        <motion.div
          style={motionLayerStyle}
          className="absolute -top-20 -right-24 hidden h-[28rem] w-[36rem] opacity-[0.22] lg:block will-change-transform"
        >
          <div className="relative h-full w-full">
            <Image
              src="/images/ambient-mobius.jpg"
              alt=""
              fill
              sizes="576px"
              className="chrome-blend object-contain"
            />
          </div>
        </motion.div>

        {/* Secondary warm-bronze inverted Mobius fragment bleeding off bottom-left */}
        <motion.div
          style={counterLayerStyle}
          className="absolute -bottom-14 -left-24 hidden h-[24rem] w-[32rem] rotate-180 opacity-[0.14] md:block will-change-transform"
        >
          <div className="relative h-full w-full">
            <Image
              src="/images/ambient-mobius.jpg"
              alt=""
              fill
              sizes="512px"
              style={{
                filter:
                  "grayscale(1) sepia(0.65) hue-rotate(-6deg) saturate(0.95) brightness(0.75) contrast(1.12)",
              }}
              className="chrome-blend object-contain"
            />
          </div>
        </motion.div>

        {/* Oversized vertical distorted numeral bleeding along left margin */}
        <motion.div
          style={counterLayerStyle}
          className="absolute top-16 -left-10 hidden xl:block will-change-transform"
        >
          <span
            className="block font-tech text-[17rem] font-bold leading-none tracking-[-0.09em] text-transparent"
            style={{
              WebkitTextStroke: "1px rgba(213, 189, 154, 0.08)",
              transform: "scaleY(1.18) skewX(-6deg)",
            }}
          >
            01
          </span>
        </motion.div>

        {/* Technical orbital compass diagram with degree ticks */}
        <svg
          viewBox="0 0 560 560"
          fill="none"
          className="absolute top-10 -right-28 hidden h-[30rem] w-[30rem] opacity-[0.16] md:block"
        >
          <defs>
            <linearGradient id={`proj-orb-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38d9f5" />
              <stop offset="50%" stopColor="#d8e2ec" />
              <stop offset="100%" stopColor="#d5bd9a" />
            </linearGradient>
          </defs>
          <ellipse
            cx="280"
            cy="280"
            rx="240"
            ry="118"
            transform="rotate(-24 280 280)"
            stroke={`url(#proj-orb-${uid})`}
            strokeWidth="0.9"
          />
          <ellipse
            cx="280"
            cy="280"
            rx="212"
            ry="94"
            transform="rotate(32 280 280)"
            stroke="#d5bd9a"
            strokeWidth="0.6"
            strokeDasharray="4 9"
          />
          <line x1="60" y1="280" x2="500" y2="280" stroke="rgba(216,226,236,0.22)" strokeWidth="0.5" />
          <line x1="280" y1="60" x2="280" y2="500" stroke="rgba(216,226,236,0.22)" strokeWidth="0.5" />
        </svg>

        {/* Fine halftone patch along upper-left edge */}
        <div
          className="absolute top-0 left-0 h-72 w-80 opacity-[0.11]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(56,217,245,0.75) 1px, transparent 1px)",
            backgroundSize: "9px 9px",
            maskImage:
              "radial-gradient(ellipse 80% 80% at 15% 15%, #000 0%, transparent 72%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 80% at 15% 15%, #000 0%, transparent 72%)",
          }}
        />
      </div>
    );
  }

  if (variant === "services") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none overflow-hidden"
        style={{
          // Fade softly below top boundary so DarkToWarmTransition seam remains 100% invisible
          maskImage:
            "linear-gradient(to bottom, transparent 0%, transparent 14%, #000 32%, #000 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, transparent 14%, #000 32%, #000 100%)",
        }}
      >
        {/* Distorted oversized hollow bronze editorial letterform */}
        <motion.div
          style={motionLayerStyle}
          className="absolute right-[-3%] bottom-2 hidden md:block will-change-transform"
        >
          <span
            className="block font-tech text-[clamp(8rem,18vw,16.5rem)] font-bold leading-[0.8] tracking-[-0.07em] text-transparent"
            style={{
              WebkitTextStroke: "1.2px rgba(41, 34, 27, 0.14)",
              transform: "scaleX(1.16) skewX(-10deg)",
            }}
          >
            FORM
          </span>
        </motion.div>

        {/* Fine diagonal engraved print lines on far-left */}
        <div
          className="absolute top-28 left-0 h-80 w-64 opacity-[0.14]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, rgba(23,33,43,0.45) 0px, rgba(23,33,43,0.45) 1px, transparent 1px, transparent 14px)",
            maskImage:
              "radial-gradient(ellipse 85% 85% at 0% 50%, #000 0%, transparent 70%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 85% at 0% 50%, #000 0%, transparent 70%)",
          }}
        />

        {/* Lower-right warm halftone screenprint dot texture */}
        <div
          className="absolute right-0 bottom-0 h-64 w-96 opacity-[0.16]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(41,34,27,0.75) 1.1px, transparent 1.1px)",
            backgroundSize: "10px 10px",
            maskImage:
              "radial-gradient(ellipse 85% 85% at 95% 95%, #000 0%, transparent 70%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 85% at 95% 95%, #000 0%, transparent 70%)",
          }}
        />

        {/* Subtle print registration marks */}
        <div className="absolute top-24 right-7 hidden text-[#29221b]/28 lg:block">
          <RegistrationMark />
        </div>
        <div className="absolute bottom-8 left-7 hidden text-[#29221b]/28 lg:block">
          <RegistrationMark />
        </div>
      </div>
    );
  }

  if (variant === "enquiry") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none overflow-hidden"
      >
        {/* Oversized vertical rotated print wordmark along left margin */}
        <motion.div
          style={counterLayerStyle}
          className="absolute top-24 left-1 hidden xl:block will-change-transform"
        >
          <span
            className="block font-tech text-[10rem] font-bold leading-none tracking-[-0.06em] text-transparent [writing-mode:vertical-rl]"
            style={{
              WebkitTextStroke: "1px rgba(41, 34, 27, 0.14)",
              transform: "rotate(180deg) skewY(-6deg)",
            }}
          >
            INDEX
          </span>
        </motion.div>

        {/* Offset bronze orbital diagram peeking behind upper-right */}
        <svg
          viewBox="0 0 500 500"
          fill="none"
          className="absolute -top-24 -right-24 hidden h-[28rem] w-[28rem] opacity-[0.22] md:block"
        >
          <ellipse
            cx="250"
            cy="250"
            rx="210"
            ry="110"
            transform="rotate(28 250 250)"
            stroke="rgba(41,34,27,0.5)"
            strokeWidth="0.85"
          />
          <ellipse
            cx="250"
            cy="250"
            rx="165"
            ry="165"
            stroke="rgba(92,73,52,0.38)"
            strokeWidth="0.6"
            strokeDasharray="3 8"
          />
        </svg>

        {/* Geometric diagonal bronze printed chevron block on lower-right */}
        <motion.div
          style={motionLayerStyle}
          className="absolute right-0 bottom-0 h-56 w-80 opacity-[0.18] will-change-transform"
        >
          <div
            className="h-full w-full"
            style={{
              backgroundImage:
                "repeating-linear-gradient(-32deg, rgba(41,34,27,0.65) 0px, rgba(41,34,27,0.65) 1px, transparent 1px, transparent 11px)",
              maskImage:
                "linear-gradient(135deg, transparent 25%, #000 100%)",
              WebkitMaskImage:
                "linear-gradient(135deg, transparent 25%, #000 100%)",
            }}
          />
        </motion.div>

        {/* Lower-left warm halftone screen */}
        <div
          className="absolute bottom-0 left-0 h-72 w-80 opacity-[0.15]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(36,30,25,0.8) 1px, transparent 1px)",
            backgroundSize: "11px 11px",
            maskImage:
              "radial-gradient(ellipse 80% 80% at 8% 92%, #000 0%, transparent 72%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 80% at 8% 92%, #000 0%, transparent 72%)",
          }}
        />
      </div>
    );
  }

  if (variant === "contact") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none overflow-hidden"
      >
        {/* Warm champagne/bronze metallic 3D Mobius fragment tucked at lower-right */}
        <motion.div
          style={motionLayerStyle}
          className="absolute -right-24 -bottom-20 hidden h-[26rem] w-[34rem] opacity-[0.2] lg:block will-change-transform"
        >
          <div className="relative h-full w-full">
            <Image
              src="/images/ambient-mobius.jpg"
              alt=""
              fill
              sizes="544px"
              style={{
                filter:
                  "grayscale(1) sepia(0.55) hue-rotate(-5deg) saturate(0.88) brightness(0.76) contrast(1.14)",
              }}
              className="chrome-blend object-contain"
            />
          </div>
        </motion.div>

        {/* Giant skewed outlined editorial display word */}
        <motion.div
          style={counterLayerStyle}
          className="absolute top-6 right-[-2%] hidden md:block will-change-transform"
        >
          <span
            className="block font-serif text-[clamp(8rem,18vw,16rem)] italic font-light leading-[0.8] tracking-[-0.05em] text-transparent"
            style={{
              WebkitTextStroke: "1px rgba(213, 189, 154, 0.09)",
              transform: "skewX(-10deg)",
            }}
          >
            Craft
          </span>
        </motion.div>

        {/* Fine vertical ruled editorial ledger + cyan hairline */}
        <div
          className="absolute inset-y-0 left-0 w-44 opacity-[0.12]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(to right, rgba(216,226,236,0.22) 0px, rgba(216,226,236,0.22) 1px, transparent 1px, transparent 28px)",
            maskImage:
              "linear-gradient(to right, #000 0%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, #000 0%, transparent 100%)",
          }}
        />

        {/* Subtle orbital sweep guiding eye toward the enquiry form */}
        <svg
          viewBox="0 0 800 320"
          fill="none"
          className="absolute bottom-6 left-[-10%] hidden h-64 w-[58rem] opacity-[0.16] md:block"
        >
          <path
            d="M 0 260 Q 320 20 800 180"
            stroke="rgba(56,217,245,0.45)"
            strokeWidth="0.75"
            strokeDasharray="6 10"
          />
        </svg>

        {/* Subtle bottom-left halftone stipple */}
        <div
          className="absolute bottom-0 left-0 h-56 w-80 opacity-[0.13]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(213,189,154,0.85) 1px, transparent 1px)",
            backgroundSize: "10px 10px",
            maskImage:
              "radial-gradient(ellipse 80% 80% at 10% 95%, #000 0%, transparent 72%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 80% at 10% 95%, #000 0%, transparent 72%)",
          }}
        />
      </div>
    );
  }

  // Footer: Back Cover — ultra-restrained monogram watermark & hairline rules
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 select-none overflow-hidden"
    >
      {/* Faint outlined AU monogram bleeding behind right side */}
      <motion.div
        style={motionLayerStyle}
        className="absolute -right-8 -bottom-10 hidden sm:block will-change-transform"
      >
        <span
          className="block font-serif text-[clamp(9rem,22vw,18rem)] italic font-light leading-[0.78] tracking-[-0.08em] text-transparent"
          style={{
            WebkitTextStroke: "1px rgba(213, 189, 154, 0.08)",
            transform: "skewX(-8deg)",
          }}
        >
          AU
        </span>
      </motion.div>

      {/* Subtle printed colophon horizontal rules on left */}
      <div
        className="absolute top-0 left-0 h-full w-64 opacity-[0.08]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, rgba(213,189,154,0.4) 0px, rgba(213,189,154,0.4) 1px, transparent 1px, transparent 18px)",
          maskImage:
            "radial-gradient(ellipse 85% 75% at 0% 50%, #000 0%, transparent 72%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 75% at 0% 50%, #000 0%, transparent 72%)",
        }}
      />
    </div>
  );
}
