import { useId } from "react";

interface SectionDividerProps {
  flip?: boolean;
}

/** Artistic curved gradient wave divider eliminating flat empty transitions. */
export function SectionDivider({ flip = false }: SectionDividerProps) {
  const id = useId();
  const mainId = `divider-main-${id}`;
  const softId = `divider-soft-${id}`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative -my-px h-14 w-full overflow-hidden bg-obsidian sm:h-20"
    >
      <div className="absolute inset-x-0 top-1/2 h-16 -translate-y-1/2 bg-[radial-gradient(ellipse_55%_100%_at_50%_50%,rgba(56,217,245,0.13)_0%,rgba(165,233,255,0.07)_42%,transparent_75%)] blur-xl" />
      <svg
        viewBox="0 0 1440 80"
        fill="none"
        preserveAspectRatio="none"
        className={`relative h-full w-full ${flip ? "scale-x-[-1]" : ""}`}
      >
        <defs>
          <linearGradient id={mainId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(212,216,232,0)" />
            <stop offset="28%" stopColor="rgba(56,217,245,0.42)" />
            <stop offset="50%" stopColor="rgba(216,226,236,0.68)" />
            <stop offset="72%" stopColor="rgba(165,233,255,0.42)" />
            <stop offset="100%" stopColor="rgba(212,216,232,0)" />
          </linearGradient>
          <linearGradient id={softId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(212,216,232,0)" />
            <stop offset="50%" stopColor="rgba(165,233,255,0.28)" />
            <stop offset="100%" stopColor="rgba(212,216,232,0)" />
          </linearGradient>
        </defs>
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
      </svg>
    </div>
  );
}
