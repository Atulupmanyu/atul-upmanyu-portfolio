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
      <div className="mb-5 flex items-center gap-3.5 font-mono text-[10px] uppercase tracking-[0.28em] sm:text-[11px]">
        <span className="text-gold">{index}</span>
        <span className="inline-block h-px w-10 bg-gradient-to-r from-violet via-electric/60 to-transparent" />
        <span className="text-ash">{eyebrow}</span>
      </div>
      <h2 className="font-serif text-[clamp(2.85rem,6.4vw,5.6rem)] font-light leading-[0.92] tracking-[-0.025em] text-ivory">
        {title}{" "}
        {accent ? (
          <em className="chrome-text font-serif font-normal italic">
            {accent}
          </em>
        ) : null}
      </h2>
    </Reveal>
  );
}
