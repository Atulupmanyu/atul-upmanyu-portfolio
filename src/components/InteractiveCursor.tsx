"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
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

const INTERACTIVE_SELECTOR =
  "a, button, [role='button'], [role='radio'], [role='checkbox'], summary, label";
const TEXT_INPUT_SELECTOR = "input, textarea, select, [contenteditable='true']";

/**
 * Refined custom cursor (central dot + trailing ring) and soft radial spotlight.
 * Active strictly on precise pointer devices when prefers-reduced-motion is off.
 * Uses Framer Motion values to avoid React re-renders during pointer movement.
 */
export function InteractiveCursor() {
  const isFinePointer = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    getServerSnapshot
  );
  const shouldReduceMotion = useReducedMotion();
  const enabled = isFinePointer && !shouldReduceMotion;

  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [overTextInput, setOverTextInput] = useState(false);

  // Raw coordinates (offscreen initially)
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Snappy core dot, smooth trailing ring, slow ambient spotlight
  const dotX = useSpring(mouseX, { stiffness: 900, damping: 48, mass: 0.2 });
  const dotY = useSpring(mouseY, { stiffness: 900, damping: 48, mass: 0.2 });

  const ringX = useSpring(mouseX, { stiffness: 210, damping: 26, mass: 0.5 });
  const ringY = useSpring(mouseY, { stiffness: 210, damping: 26, mass: 0.5 });

  const spotX = useSpring(mouseX, { stiffness: 95, damping: 24, mass: 0.8 });
  const spotY = useSpring(mouseY, { stiffness: 95, damping: 24, mass: 0.8 });

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove("has-custom-cursor");
      return;
    }

    document.documentElement.classList.add("has-custom-cursor");

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      setVisible(true);

      const target = event.target;
      if (target instanceof Element) {
        const isText = Boolean(target.closest(TEXT_INPUT_SELECTOR));
        setOverTextInput(isText);
        setHovering(!isText && Boolean(target.closest(INTERACTIVE_SELECTOR)));
      }
    };

    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);
    const handleLeave = () => {
      setVisible(false);
      setHovering(false);
      setPressed(false);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerdown", handleDown, { passive: true });
    window.addEventListener("pointerup", handleUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", handleLeave);
    window.addEventListener("blur", handleLeave);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("pointerup", handleUp);
      document.documentElement.removeEventListener("mouseleave", handleLeave);
      window.removeEventListener("blur", handleLeave);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) {
    return null;
  }

  const showCursor = visible && !overTextInput;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[999]">
      {/* Soft ambient radial spotlight following the cursor */}
      <motion.div
        style={{
          x: spotX,
          y: spotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="fixed top-0 left-0 h-[440px] w-[440px] rounded-full will-change-transform"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(213,189,154,0.085) 0%, rgba(216,226,236,0.045) 32%, rgba(56,217,245,0.032) 54%, transparent 72%)",
          }}
        />
      </motion.div>

      {/* Elegant trailing outer ring — champagne / silver / subtle cyan */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: showCursor ? (hovering ? 0.96 : 0.72) : 0,
          scale: pressed ? 0.8 : hovering ? 1.52 : 1,
        }}
        transition={{
          opacity: { duration: 0.22 },
          scale: { type: "spring", stiffness: 280, damping: 24 },
        }}
        className="fixed top-0 left-0 flex h-9 w-9 items-center justify-center rounded-full will-change-transform"
      >
        <div
          className="h-full w-full rounded-full border transition-colors duration-300"
          style={{
            borderColor: hovering
              ? "rgba(56, 217, 245, 0.58)"
              : "rgba(213, 189, 154, 0.52)",
            background: hovering
              ? "radial-gradient(circle, rgba(213,189,154,0.08) 0%, rgba(56,217,245,0.06) 65%, transparent 100%)"
              : "transparent",
            boxShadow: hovering
              ? "0 0 22px -6px rgba(56,217,245,0.38), inset 0 0 12px -4px rgba(216,226,236,0.28)"
              : "0 0 16px -6px rgba(213,189,154,0.26)",
          }}
        />
      </motion.div>

      {/* Crisp small central dot */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: showCursor ? 1 : 0,
          scale: pressed ? 0.65 : hovering ? 0.55 : 1,
        }}
        transition={{
          opacity: { duration: 0.16 },
          scale: { type: "spring", stiffness: 420, damping: 28 },
        }}
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full will-change-transform"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              "radial-gradient(circle, #f5f9fc 0%, #d5bd9a 72%, #38d9f5 100%)",
            boxShadow:
              "0 0 8px rgba(213,189,154,0.75), 0 0 14px rgba(56,217,245,0.32)",
          }}
        />
      </motion.div>
    </div>
  );
}
