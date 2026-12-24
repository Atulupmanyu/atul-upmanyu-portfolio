"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useReducedMotion } from "framer-motion";
import { formatINR } from "@/lib/quote";

interface AnimatedPriceProps {
  value: number;
  className?: string;
}

export function AnimatedPrice({ value, className = "" }: AnimatedPriceProps) {
  const shouldReduceMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(value);
  const currentRef = useRef(value);

  useEffect(() => {
    const start = currentRef.current;
    if (start === value) {
      return;
    }

    if (shouldReduceMotion) {
      currentRef.current = value;
      const frame = requestAnimationFrame(() => setDisplayValue(value));
      return () => cancelAnimationFrame(frame);
    }

    const controls = animate(start, value, {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        const rounded = Math.round(latest);
        currentRef.current = rounded;
        setDisplayValue(rounded);
      },
    });

    return () => controls.stop();
  }, [value, shouldReduceMotion]);

  return (
    <span className={className} aria-live="polite" aria-atomic="true">
      {formatINR(displayValue)}
    </span>
  );
}
