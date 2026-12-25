"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { EDITORIAL_EASE } from "./Reveal";

// Use any-pointer/any-hover so hybrid touch+mouse Windows laptops stay enabled,
// while pure touch phones/tablets remain disabled.
const FINE_POINTER_QUERY = "(any-pointer: fine) and (any-hover: hover)";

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

interface CharEntry {
  el: HTMLSpanElement;
  scale: MotionValue<number>;
  y: MotionValue<number>;
  progress: MotionValue<number>;
}

interface MagneticTextContextValue {
  enabled: boolean;
  maxScale: number;
  register: (entry: CharEntry) => () => void;
}

const MagneticTextContext = createContext<MagneticTextContextValue | null>(null);

interface MagneticTextGroupProps {
  children: ReactNode;
  className?: string;
  radius?: number;
  maxScale?: number;
  lift?: number;
}

/**
 * Continuous cursor-tracking ripple/magnification wave across one or more
 * MagneticText segments inside a heading (supports multi-line & mixed colors).
 *
 * Uses a single rAF-throttled window mousemove + scroll listener measuring live
 * element rects, guaranteeing accurate tracking even after scrolling, layout
 * animations, or fast pointer entry — with zero React re-renders.
 */
export function MagneticTextGroup({
  children,
  className = "",
  radius = 128,
  maxScale = 1.32,
  lift = 7,
}: MagneticTextGroupProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const charsRef = useRef<Set<CharEntry>>(new Set());
  const isFinePointer = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    getServerSnapshot
  );
  const shouldReduceMotion = useReducedMotion();
  const enabled = isFinePointer && !shouldReduceMotion;

  const register = useCallback((entry: CharEntry) => {
    charsRef.current.add(entry);
    return () => {
      charsRef.current.delete(entry);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let rafId: number | null = null;
    let lastX = -9999;
    let lastY = -9999;
    let hasPointer = false;
    let isTouchActive = false;
    let resetActive = false;

    const resetAll = () => {
      if (resetActive) return;
      resetActive = true;
      charsRef.current.forEach((entry) => {
        entry.scale.set(1);
        entry.y.set(0);
        entry.progress.set(0);
      });
    };

    const update = () => {
      rafId = null;
      if (!hasPointer || isTouchActive || !containerRef.current) {
        resetAll();
        return;
      }

      // Measure the full heading block (handles multi-line wrapped headings cleanly)
      const host = containerRef.current.parentElement ?? containerRef.current;
      const hostRect = host.getBoundingClientRect();
      const pad = radius * 0.75;

      const inside =
        lastX >= hostRect.left - pad &&
        lastX <= hostRect.right + pad &&
        lastY >= hostRect.top - pad &&
        lastY <= hostRect.bottom + pad;

      if (!inside) {
        resetAll();
        return;
      }

      resetActive = false;
      const sigma = radius * 0.48;
      const twoSigmaSq = 2 * sigma * sigma;
      const scaleRange = maxScale - 1;

      charsRef.current.forEach((entry) => {
        const rect = entry.el.getBoundingClientRect();
        if (rect.width === 0 && rect.height === 0) return;

        const cx = rect.left + rect.width * 0.5;
        const cy = rect.top + rect.height * 0.5;
        const dx = lastX - cx;
        const dy = lastY - cy;
        const distSq = dx * dx + dy * dy;

        if (distSq >= radius * radius) {
          entry.scale.set(1);
          entry.y.set(0);
          entry.progress.set(0);
          return;
        }

        const t = Math.exp(-distSq / twoSigmaSq);
        entry.scale.set(1 + scaleRange * t);
        entry.y.set(-lift * t);
        entry.progress.set(t);
      });
    };

    const schedule = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    const handleMouseMove = (event: MouseEvent) => {
      isTouchActive = false;
      hasPointer = true;
      lastX = event.clientX;
      lastY = event.clientY;
      schedule();
    };

    const handleScroll = () => {
      if (hasPointer && !isTouchActive) {
        schedule();
      }
    };

    const handleLeave = () => {
      hasPointer = false;
      lastX = -9999;
      lastY = -9999;
      schedule();
    };

    const handleTouchStart = () => {
      isTouchActive = true;
      hasPointer = false;
      resetAll();
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.documentElement.addEventListener("mouseleave", handleLeave);
    window.addEventListener("blur", handleLeave);
    window.addEventListener("touchstart", handleTouchStart, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      document.documentElement.removeEventListener("mouseleave", handleLeave);
      window.removeEventListener("blur", handleLeave);
      window.removeEventListener("touchstart", handleTouchStart);
    };
  }, [enabled, radius, maxScale, lift]);

  const contextValue = useMemo(
    () => ({ enabled, maxScale, register }),
    [enabled, maxScale, register]
  );

  return (
    <MagneticTextContext.Provider value={contextValue}>
      <span ref={containerRef} className={`inline ${className}`}>
        {children}
      </span>
    </MagneticTextContext.Provider>
  );
}

interface MagneticCharProps {
  char: string;
  baseColor: string;
  activeColor: string;
  revealDelay?: number;
  revealInView?: boolean;
  reveal?: boolean;
}

function MagneticChar({
  char,
  baseColor,
  activeColor,
  revealDelay = 0,
  revealInView = false,
  reveal = false,
}: MagneticCharProps) {
  const ctx = useContext(MagneticTextContext);
  const charRef = useRef<HTMLSpanElement>(null);

  const rawScale = useMotionValue(1);
  const rawY = useMotionValue(0);
  const rawProgress = useMotionValue(0);

  const scale = useSpring(rawScale, { stiffness: 360, damping: 22, mass: 0.32 });
  const y = useSpring(rawY, { stiffness: 360, damping: 22, mass: 0.32 });
  const smoothProgress = useSpring(rawProgress, {
    stiffness: 340,
    damping: 26,
    mass: 0.32,
  });
  const color = useTransform(smoothProgress, [0, 1], [baseColor, activeColor]);

  useEffect(() => {
    if (!ctx?.enabled || !charRef.current) return;
    return ctx.register({
      el: charRef.current,
      scale: rawScale,
      y: rawY,
      progress: rawProgress,
    });
  }, [ctx, rawScale, rawY, rawProgress]);

  const innerContent = reveal ? (
    <span className="inline-block overflow-hidden py-[0.08em] -my-[0.08em] align-bottom">
      <motion.span
        className="inline-block"
        initial={{ y: "105%", opacity: 0 }}
        {...(revealInView
          ? {
              whileInView: { y: "0%", opacity: 1 },
              viewport: { once: true, amount: "some" },
            }
          : { animate: { y: "0%", opacity: 1 } })}
        transition={{
          duration: 0.62,
          delay: revealDelay,
          ease: EDITORIAL_EASE,
        }}
      >
        {char}
      </motion.span>
    </span>
  ) : (
    char
  );

  return (
    <motion.span
      ref={charRef}
      style={{
        scale,
        y,
        color,
        transformOrigin: "center bottom",
      }}
      className="inline-block align-bottom will-change-transform"
    >
      {innerContent}
    </motion.span>
  );
}

interface MagneticTextProps {
  text: string;
  baseColor: string;
  activeColor: string;
  className?: string;
  reveal?: boolean;
  revealInView?: boolean;
  delayOffset?: number;
  stagger?: number;
}

/**
 * Interactive per-letter ripple/magnification text segment.
 * Preserves literal spaces for accessibility, copy/paste text selection, and tests.
 */
export function MagneticText({
  text,
  baseColor,
  activeColor,
  className = "",
  reveal = false,
  revealInView = false,
  delayOffset = 0,
  stagger = 0.022,
}: MagneticTextProps) {
  const ctx = useContext(MagneticTextContext);
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion || (!ctx?.enabled && !reveal)) {
    return <span className={className}>{text}</span>;
  }

  const words = text.split(" ");
  const wordOffsets = words.reduce<number[]>((acc, word, i) => {
    acc.push(i === 0 ? 0 : acc[i - 1] + words[i - 1].length);
    return acc;
  }, []);

  // Touch devices with reveal enabled still get clean masked entrance (zero pointer overhead)
  if (!ctx?.enabled && reveal) {
    return (
      <span className={className}>
        {words.map((word, wordIdx) => {
          const startIdx = wordOffsets[wordIdx];
          return (
            <span key={`${word}-${wordIdx}`}>
              <span className="inline-block whitespace-nowrap align-bottom">
                {Array.from(word).map((char, idx) => (
                  <span
                    key={`${char}-${idx}`}
                    className="inline-block overflow-hidden py-[0.06em] -my-[0.06em] align-bottom"
                  >
                    <motion.span
                      className="inline-block"
                      initial={{ y: "105%", opacity: 0 }}
                      {...(revealInView
                        ? {
                            whileInView: { y: "0%", opacity: 1 },
                            viewport: { once: true, amount: "some" },
                          }
                        : { animate: { y: "0%", opacity: 1 } })}
                      transition={{
                        duration: 0.62,
                        delay: delayOffset + (startIdx + idx) * stagger,
                        ease: EDITORIAL_EASE,
                      }}
                    >
                      {char}
                    </motion.span>
                  </span>
                ))}
              </span>
              {wordIdx < words.length - 1 ? " " : null}
            </span>
          );
        })}
      </span>
    );
  }

  return (
    <span className={className}>
      {words.map((word, wordIdx) => {
        const startIdx = wordOffsets[wordIdx];
        return (
          <span key={`${word}-${wordIdx}`}>
            <span className="inline-block whitespace-nowrap align-bottom">
              {Array.from(word).map((char, idx) => (
                <MagneticChar
                  key={`${char}-${idx}`}
                  char={char}
                  baseColor={baseColor}
                  activeColor={activeColor}
                  reveal={reveal}
                  revealInView={revealInView}
                  revealDelay={delayOffset + (startIdx + idx) * stagger}
                />
              ))}
            </span>
            {wordIdx < words.length - 1 ? " " : null}
          </span>
        );
      })}
    </span>
  );
}
