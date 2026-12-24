import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  accent?: string;
  className?: string;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  accent,
  className = "",
}: SectionHeadingProps) {
  return (
    <Reveal className={className}>
      <div className="mb-5 flex items-center gap-3.5 font-mono text-[10px] uppercase tracking-[0.26em] sm:text-[11px]">
        <span className="text-gold">{index}</span>
        <span className="inline-block h-px w-8 bg-gold/45" />
        <span className="text-ash">{eyebrow}</span>
      </div>
      <h2 className="font-serif text-[clamp(2.6rem,6vw,5.4rem)] leading-[0.94] tracking-[-0.025em] text-ivory">
        {title}{" "}
        {accent ? (
          <em className="font-serif italic text-gold">{accent}</em>
        ) : null}
      </h2>
    </Reveal>
  );
}
