"use client";

import { useRef, useSyncExternalStore, type MouseEvent, type ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { EDITORIAL_EASE } from "./Reveal";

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

function useFinePointer() {
  return useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    getServerSnapshot
  );
}

interface LetterRevealProps {
  text: string;
  className?: string;
  delayOffset?: number;
  stagger?: number;
  inView?: boolean;
}

/**
 * Splits text into accessible words + letters with masked slide-up reveal.
 * Preserves literal spaces and readable textContent for screen readers & tests.
 */
export function LetterReveal({
  text,
  className = "",
  delayOffset = 0,
  stagger = 0.024,
  inView = false,
}: LetterRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <span className={className}>{text}</span>;
  }

  const words = text.split(" ");
  const wordOffsets = words.reduce<number[]>((acc, word, i) => {
    acc.push(i === 0 ? 0 : acc[i - 1] + words[i - 1].length);
    return acc;
  }, []);

  return (
    <span className={className}>
      {words.map((word, wordIdx) => {
        const startIdx = wordOffsets[wordIdx];
        return (
          <span key={`${word}-${wordIdx}`}>
            <span className="inline-block whitespace-nowrap align-bottom">
              {Array.from(word).map((char, idx) => {
                const delay = delayOffset + (startIdx + idx) * stagger;
                return (
                  <span
                    key={`${char}-${idx}`}
                    className="inline-block overflow-hidden py-[0.06em] -my-[0.06em] align-bottom"
                  >
                    <motion.span
                      className="inline-block"
                      initial={{ y: "105%", opacity: 0 }}
                      {...(inView
                        ? {
                            whileInView: { y: "0%", opacity: 1 },
                            viewport: { once: true, amount: "some" },
                          }
                        : { animate: { y: "0%", opacity: 1 } })}
                      transition={{
                        duration: 0.62,
                        delay,
                        ease: EDITORIAL_EASE,
                      }}
                    >
                      {char}
                    </motion.span>
                  </span>
                );
              })}
            </span>
            {wordIdx < words.length - 1 ? " " : null}
          </span>
        );
      })}
    </span>
  );
}

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
  maxTilt?: number;
}

/**
 * Restrained pointer-responsive 3D perspective tilt card with zero-rerender
 * cursor-tracking light reflection and soft perimeter shimmer.
 * Automatically disabled on touch devices and under prefers-reduced-motion.
 */
export function TiltCard({
  children,
  className = "",
  spotlightColor = "rgba(213, 189, 154, 0.18)",
  maxTilt = 4.5,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const isFinePointer = useFinePointer();
  const enabled = isFinePointer && !shouldReduceMotion;

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 180, damping: 22 });
  const rotateY = useSpring(rawRotateY, { stiffness: 180, damping: 22 });

  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);
  const spotOpacity = useMotionValue(0);
  const smoothSpotX = useSpring(spotX, { stiffness: 200, damping: 26 });
  const smoothSpotY = useSpring(spotY, { stiffness: 200, damping: 26 });
  const smoothSpotOpacity = useSpring(spotOpacity, {
    stiffness: 180,
    damping: 26,
  });

  const sheenBg = useMotionTemplate`radial-gradient(300px circle at ${smoothSpotX}% ${smoothSpotY}%, ${spotlightColor} 0%, rgba(216, 226, 236, 0.08) 38%, rgba(56, 217, 245, 0.06) 60%, transparent 78%)`;
  const borderBg = useMotionTemplate`radial-gradient(240px circle at ${smoothSpotX}% ${smoothSpotY}%, rgba(213, 189, 154, 0.55) 0%, rgba(56, 217, 245, 0.28) 45%, transparent 72%)`;

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!enabled || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    rawRotateY.set((px - 0.5) * maxTilt * 2);
    rawRotateX.set((0.5 - py) * maxTilt * 2);
    spotX.set(px * 100);
    spotY.set(py * 100);
    spotOpacity.set(1);
  };

  const handleMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    spotOpacity.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        enabled
          ? {
              rotateX,
              rotateY,
              transformPerspective: 1000,
              transformStyle: "preserve-3d",
            }
          : undefined
      }
      className={`relative will-change-transform ${className}`}
    >
      {/* Moving light reflection across the card surface */}
      {enabled ? (
        <>
          <motion.div
            aria-hidden="true"
            style={{ background: sheenBg, opacity: smoothSpotOpacity }}
            className="pointer-events-none absolute inset-0 z-[2]"
          />
          {/* Subtle cursor-tracking metallic rim highlight */}
          <motion.div
            aria-hidden="true"
            style={{
              background: borderBg,
              opacity: smoothSpotOpacity,
              WebkitMask:
                "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
              WebkitMaskComposite: "xor",
              maskComposite: "exclude",
              padding: "1px",
            }}
            className="pointer-events-none absolute inset-0 z-[3]"
          />
        </>
      ) : null}
      {children}
    </motion.div>
  );
}

interface MagneticProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Subtle magnetic hover pull for key CTA buttons.
 * Strictly disabled on touch devices and under prefers-reduced-motion.
 */
export function Magnetic({
  children,
  className = "",
  strength = 0.18,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const isFinePointer = useFinePointer();
  const enabled = isFinePointer && !shouldReduceMotion;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 20, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 260, damping: 20, mass: 0.4 });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    const clamp = (val: number, max = 9) => Math.max(-max, Math.min(max, val));
    rawX.set(clamp(dx * strength));
    rawY.set(clamp(dy * strength));
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={enabled ? { x, y } : undefined}
      className={`inline-flex will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}
