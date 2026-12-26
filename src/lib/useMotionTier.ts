"use client";

import { useEffect, useState, useSyncExternalStore, type RefObject } from "react";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const MOBILE_QUERY = "(max-width: 768px)";
const FINE_POINTER_QUERY = "(pointer: fine) and (hover: hover)";

interface NetworkInformation {
  saveData?: boolean;
}

interface NavigatorWithHints extends Navigator {
  connection?: NetworkInformation;
  deviceMemory?: number;
}

function subscribeMedia(query: string, callback: () => void) {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return () => {};
  }
  const media = window.matchMedia(query);
  media.addEventListener?.("change", callback);
  return () => media.removeEventListener?.("change", callback);
}

function readMedia(query: string): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia(query).matches;
}

function subscribeNoop() {
  return () => {};
}

function readWeakDevice(): boolean {
  if (typeof navigator === "undefined") return false;
  const nav = navigator as NavigatorWithHints;
  if (nav.connection?.saveData) return true;
  if (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 4) {
    return true;
  }
  return false;
}

function readWebGL2Support(): boolean {
  if (typeof document === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2");
    if (!gl) return false;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

let cachedWebGL2Support: boolean | null = null;
function getCachedWebGL2Support(): boolean {
  if (cachedWebGL2Support === null) {
    cachedWebGL2Support = readWebGL2Support();
  }
  return cachedWebGL2Support;
}

function getServerFalse() {
  return false;
}

export interface MotionTier {
  hydrated: boolean;
  prefersReducedMotion: boolean;
  isMobile: boolean;
  isFinePointer: boolean;
  isWeakDevice: boolean;
  hasWebGL2: boolean;
  allowWebGL: boolean;
  dpr: number;
}

/**
 * Shared client capability & accessibility tier detector matching motion-site
 * craft-floor rules. Safe for SSR and jsdom/Vitest (defaults to non-WebGL on
 * server, upgrades cleanly after hydration).
 */
export function useMotionTier(): MotionTier {
  const hydrated = useSyncExternalStore(
    subscribeNoop,
    () => true,
    getServerFalse
  );
  const prefersReducedMotion = useSyncExternalStore(
    (cb) => subscribeMedia(REDUCED_MOTION_QUERY, cb),
    () => readMedia(REDUCED_MOTION_QUERY),
    getServerFalse
  );
  const isMobile = useSyncExternalStore(
    (cb) => subscribeMedia(MOBILE_QUERY, cb),
    () => readMedia(MOBILE_QUERY),
    getServerFalse
  );
  const isFinePointer = useSyncExternalStore(
    (cb) => subscribeMedia(FINE_POINTER_QUERY, cb),
    () => readMedia(FINE_POINTER_QUERY),
    getServerFalse
  );
  const isWeakDevice = useSyncExternalStore(
    subscribeNoop,
    readWeakDevice,
    getServerFalse
  );
  const hasWebGL2 = useSyncExternalStore(
    subscribeNoop,
    getCachedWebGL2Support,
    getServerFalse
  );

  const allowWebGL =
    hydrated &&
    !prefersReducedMotion &&
    !isMobile &&
    !isWeakDevice &&
    hasWebGL2;

  const rawDpr =
    typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;
  const dpr = Math.min(rawDpr, 1.5);

  return {
    hydrated,
    prefersReducedMotion,
    isMobile,
    isFinePointer,
    isWeakDevice,
    hasWebGL2,
    allowWebGL,
    dpr,
  };
}

/**
 * Mounts heavy WebGL2 canvases only when near the viewport so active browser
 * WebGL contexts stay strictly bounded (unmounts & releases context offscreen).
 */
export function useNearViewport(
  ref: RefObject<Element | null>,
  rootMargin = "240px 0px",
  initialVisible = false
): boolean {
  const [near, setNear] = useState(initialVisible);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        setNear(entries.some((entry) => entry.isIntersecting));
      },
      { rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, rootMargin]);

  return near;
}
