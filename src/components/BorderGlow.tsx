"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useSyncExternalStore,
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
} from "react";

export interface BorderGlowProps {
  children?: ReactNode;
  className?: string;
  contentClassName?: string;
  edgeSensitivity?: number;
  glowColor?: string;
  backgroundColor?: string;
  borderColor?: string;
  borderRadius?: number;
  glowRadius?: number;
  glowIntensity?: number;
  coneSpread?: number;
  animated?: boolean;
  colors?: string[];
  fillOpacity?: number;
}

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === "undefined" || !window.matchMedia) {
    return () => {};
  }
  const media = window.matchMedia(REDUCED_MOTION_QUERY);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getServerSnapshot() {
  return false;
}

function parseHSL(hslStr: string): { h: number; s: number; l: number } {
  const match = hslStr.match(/([\d.]+)\s*([\d.]+)%?\s*([\d.]+)%?/);
  if (!match) return { h: 40, s: 80, l: 80 };
  return {
    h: parseFloat(match[1]),
    s: parseFloat(match[2]),
    l: parseFloat(match[3]),
  };
}

function buildBoxShadow(glowColor: string, intensity: number): string {
  const { h, s, l } = parseHSL(glowColor);
  const base = `${h}deg ${s}% ${l}%`;
  const layers: [number, number, number, number, number, boolean][] = [
    [0, 0, 0, 1, 100, true],
    [0, 0, 1, 0, 60, true],
    [0, 0, 3, 0, 50, true],
    [0, 0, 6, 0, 40, true],
    [0, 0, 15, 0, 30, true],
    [0, 0, 25, 2, 20, true],
    [0, 0, 50, 2, 10, true],
    [0, 0, 1, 0, 60, false],
    [0, 0, 3, 0, 50, false],
    [0, 0, 6, 0, 40, false],
    [0, 0, 15, 0, 30, false],
    [0, 0, 25, 2, 20, false],
    [0, 0, 50, 2, 10, false],
  ];
  return layers
    .map(([x, y, blur, spread, alpha, inset]) => {
      const a = Math.min(alpha * intensity, 100);
      return `${inset ? "inset " : ""}${x}px ${y}px ${blur}px ${spread}px hsl(${base} / ${a}%)`;
    })
    .join(", ");
}

function easeOutCubic(x: number) {
  return 1 - Math.pow(1 - x, 3);
}

function easeInCubic(x: number) {
  return x * x * x;
}

interface AnimateOpts {
  start?: number;
  end?: number;
  duration?: number;
  delay?: number;
  ease?: (t: number) => number;
  onUpdate: (v: number) => void;
  onEnd?: () => void;
}

function animateValue({
  start = 0,
  end = 100,
  duration = 1000,
  delay = 0,
  ease = easeOutCubic,
  onUpdate,
  onEnd,
}: AnimateOpts) {
  const t0 = performance.now() + delay;
  let frame = 0;
  function tick() {
    const elapsed = performance.now() - t0;
    const t = Math.min(Math.max(elapsed / duration, 0), 1);
    onUpdate(start + (end - start) * ease(t));
    if (t < 1) frame = requestAnimationFrame(tick);
    else if (onEnd) onEnd();
  }
  const timer = setTimeout(() => {
    frame = requestAnimationFrame(tick);
  }, delay);
  return () => {
    clearTimeout(timer);
    cancelAnimationFrame(frame);
  };
}

const GRADIENT_POSITIONS = [
  "80% 55%",
  "69% 34%",
  "8% 6%",
  "41% 38%",
  "86% 85%",
  "82% 18%",
  "51% 4%",
];
const COLOR_MAP = [0, 1, 2, 0, 1, 2, 1];

function buildMeshGradients(colors: string[]): string[] {
  const gradients: string[] = [];
  for (let i = 0; i < 7; i++) {
    const c = colors[Math.min(COLOR_MAP[i], colors.length - 1)];
    gradients.push(
      `radial-gradient(at ${GRADIENT_POSITIONS[i]}, ${c} 0px, transparent 50%)`
    );
  }
  gradients.push(`linear-gradient(${colors[0]} 0 100%)`);
  return gradients;
}

function isLightColor(color: string): boolean {
  const value = color.trim().replace("#", "");
  if (!/^[\da-f]{3}([\da-f]{3})?$/i.test(value)) return false;
  const hex =
    value.length === 3
      ? value
          .split("")
          .map((char) => char + char)
          .join("")
      : value;
  const red = parseInt(hex.slice(0, 2), 16);
  const green = parseInt(hex.slice(2, 4), 16);
  const blue = parseInt(hex.slice(4, 6), 16);
  return red * 0.2126 + green * 0.7152 + blue * 0.0722 > 180;
}

/**
 * React Bits BorderGlow-TS-TW — hardened with zero React re-renders on pointer
 * movement (updates masks and opacity directly via DOM refs / CSS vars),
 * fine-pointer guards, and live prefers-reduced-motion compliance.
 */
export function BorderGlow({
  children,
  className = "",
  contentClassName = "relative z-[1] flex flex-col",
  edgeSensitivity = 30,
  glowColor = "189 90 59",
  backgroundColor = "#0b0e14",
  borderColor,
  borderRadius = 0,
  glowRadius = 28,
  glowIntensity = 0.42,
  coneSpread = 25,
  animated = false,
  colors = ["#38d9f5", "#a5e9ff", "#d5bd9a"],
  fillOpacity = 0.16,
}: BorderGlowProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const borderLayerRef = useRef<HTMLDivElement>(null);
  const fillLayerRef = useRef<HTMLDivElement>(null);
  const glowLayerRef = useRef<HTMLSpanElement>(null);
  const stateRef = useRef({
    hovered: false,
    sweep: false,
    angle: 45,
    proximity: 0,
    raf: 0,
  });

  const shouldReduceMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerSnapshot
  );

  const colorsKey = colors.join("|");
  const { borderBg, fillBg } = useMemo(() => {
    const palette = colorsKey.split("|");
    const meshGradients = buildMeshGradients(palette);
    return {
      borderBg: meshGradients.map((g) => `${g} border-box`).join(", "),
      fillBg: meshGradients.map((g) => `${g} padding-box`).join(", "),
    };
  }, [colorsKey]);

  const boxShadow = useMemo(
    () => buildBoxShadow(glowColor, glowIntensity),
    [glowColor, glowIntensity]
  );

  const applyVisuals = useCallback(() => {
    const st = stateRef.current;
    const isVisible = !shouldReduceMotion && (st.hovered || st.sweep);
    const colorSensitivity = edgeSensitivity + 20;
    const borderOpacity = isVisible
      ? Math.max(
          0,
          (st.proximity * 100 - colorSensitivity) / (100 - colorSensitivity)
        )
      : 0;
    const glowOpacity = isVisible
      ? Math.max(
          0,
          (st.proximity * 100 - edgeSensitivity) / (100 - edgeSensitivity)
        )
      : 0;
    const angleDeg = `${st.angle.toFixed(2)}deg`;
    const transition = isVisible
      ? "opacity 0.25s ease-out"
      : "opacity 0.75s ease-in-out";

    const borderEl = borderLayerRef.current;
    if (borderEl) {
      const mask = `conic-gradient(from ${angleDeg} at center, black ${coneSpread}%, transparent ${coneSpread + 15}%, transparent ${100 - coneSpread - 15}%, black ${100 - coneSpread}%)`;
      borderEl.style.opacity = String(borderOpacity);
      borderEl.style.maskImage = mask;
      borderEl.style.webkitMaskImage = mask;
      borderEl.style.transition = transition;
    }

    const fillEl = fillLayerRef.current;
    if (fillEl) {
      const fillMask = [
        "linear-gradient(to bottom, black, black)",
        "radial-gradient(ellipse at 50% 50%, black 40%, transparent 65%)",
        "radial-gradient(ellipse at 66% 66%, black 5%, transparent 40%)",
        "radial-gradient(ellipse at 33% 33%, black 5%, transparent 40%)",
        "radial-gradient(ellipse at 66% 33%, black 5%, transparent 40%)",
        "radial-gradient(ellipse at 33% 66%, black 5%, transparent 40%)",
        `conic-gradient(from ${angleDeg} at center, transparent 5%, black 15%, black 85%, transparent 95%)`,
      ].join(", ");
      fillEl.style.opacity = String(borderOpacity * fillOpacity);
      fillEl.style.maskImage = fillMask;
      fillEl.style.webkitMaskImage = fillMask;
      fillEl.style.transition = transition;
    }

    const glowEl = glowLayerRef.current;
    if (glowEl) {
      const glowMask = `conic-gradient(from ${angleDeg} at center, black 2.5%, transparent 10%, transparent 90%, black 97.5%)`;
      glowEl.style.opacity = String(glowOpacity);
      glowEl.style.maskImage = glowMask;
      glowEl.style.webkitMaskImage = glowMask;
      glowEl.style.transition = transition;
    }
  }, [coneSpread, edgeSensitivity, fillOpacity, shouldReduceMotion]);

  const scheduleApply = useCallback(() => {
    const st = stateRef.current;
    if (st.raf) return;
    st.raf = requestAnimationFrame(() => {
      st.raf = 0;
      applyVisuals();
    });
  }, [applyVisuals]);

  const handlePointerMove = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      if (shouldReduceMotion || e.pointerType !== "mouse") return;
      const card = cardRef.current;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const dx = e.clientX - rect.left - cx;
      const dy = e.clientY - rect.top - cy;
      let kx = Infinity;
      let ky = Infinity;
      if (dx !== 0) kx = cx / Math.abs(dx);
      if (dy !== 0) ky = cy / Math.abs(dy);
      stateRef.current.proximity = Math.min(Math.max(1 / Math.min(kx, ky), 0), 1);
      if (dx !== 0 || dy !== 0) {
        let degrees = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
        if (degrees < 0) degrees += 360;
        stateRef.current.angle = degrees;
      }
      scheduleApply();
    },
    [scheduleApply, shouldReduceMotion]
  );

  const handlePointerEnter = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      if (shouldReduceMotion || e.pointerType !== "mouse") return;
      stateRef.current.hovered = true;
      scheduleApply();
    },
    [scheduleApply, shouldReduceMotion]
  );

  const handlePointerLeave = useCallback(() => {
    stateRef.current.hovered = false;
    scheduleApply();
  }, [scheduleApply]);

  useEffect(() => {
    const st = stateRef.current;
    applyVisuals();
    return () => {
      if (st.raf) {
        cancelAnimationFrame(st.raf);
        st.raf = 0;
      }
    };
  }, [applyVisuals]);

  useEffect(() => {
    if (!animated || shouldReduceMotion) return undefined;
    const angleStart = 110;
    const angleEnd = 465;
    const st = stateRef.current;
    st.sweep = true;
    st.angle = angleStart;
    scheduleApply();

    const animations = [
      animateValue({
        duration: 500,
        onUpdate: (v) => {
          st.proximity = v / 100;
          scheduleApply();
        },
      }),
      animateValue({
        ease: easeInCubic,
        duration: 1500,
        end: 50,
        onUpdate: (v) => {
          st.angle = (angleEnd - angleStart) * (v / 100) + angleStart;
          scheduleApply();
        },
      }),
      animateValue({
        ease: easeOutCubic,
        delay: 1500,
        duration: 2250,
        start: 50,
        end: 100,
        onUpdate: (v) => {
          st.angle = (angleEnd - angleStart) * (v / 100) + angleStart;
          scheduleApply();
        },
      }),
      animateValue({
        ease: easeInCubic,
        delay: 2500,
        duration: 1500,
        start: 100,
        end: 0,
        onUpdate: (v) => {
          st.proximity = v / 100;
          scheduleApply();
        },
        onEnd: () => {
          st.sweep = false;
          scheduleApply();
        },
      }),
    ];

    return () => {
      animations.forEach((cancel) => cancel());
      st.sweep = false;
      scheduleApply();
    };
  }, [animated, scheduleApply, shouldReduceMotion]);

  const lightSurface = isLightColor(backgroundColor);

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      className={`relative isolate grid border ${className}`}
      style={{
        background: backgroundColor,
        borderColor:
          borderColor ??
          (lightSurface
            ? "rgb(24 24 27 / 12%)"
            : "rgba(216, 226, 236, 0.14)"),
        borderRadius: `${borderRadius}px`,
        transform: "translate3d(0, 0, 0.01px)",
      }}
    >
      {/* Mesh gradient border highlight */}
      <div
        ref={borderLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-[1] rounded-[inherit]"
        style={{
          border: "1px solid transparent",
          background: [
            `linear-gradient(${backgroundColor} 0 100%) padding-box`,
            "linear-gradient(rgb(255 255 255 / 0%) 0% 100%) border-box",
            borderBg,
          ].join(", "),
          opacity: 0,
        }}
      />

      {/* Subtle mesh gradient fill near edges */}
      <div
        ref={fillLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-[1] rounded-[inherit]"
        style={
          {
            border: "1px solid transparent",
            background: fillBg,
            maskComposite: "subtract, add, add, add, add, add",
            WebkitMaskComposite:
              "source-out, source-over, source-over, source-over, source-over, source-over",
            opacity: 0,
            mixBlendMode: lightSurface ? "normal" : "soft-light",
          } as CSSProperties
        }
      />

      {/* Restrained outer perimeter glow */}
      <span
        ref={glowLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute z-[1] rounded-[inherit]"
        style={
          {
            inset: `${-glowRadius}px`,
            opacity: 0,
            mixBlendMode: lightSurface ? "normal" : "plus-lighter",
          } as CSSProperties
        }
      >
        <span
          className="absolute rounded-[inherit]"
          style={{
            inset: `${glowRadius}px`,
            boxShadow,
          }}
        />
      </span>

      <div className={contentClassName}>{children}</div>
    </div>
  );
}

export default BorderGlow;
