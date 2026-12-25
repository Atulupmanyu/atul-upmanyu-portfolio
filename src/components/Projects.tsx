"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { FEATURED_PROJECT } from "@/data/portfolio";
import { EditorialBackdrop } from "./EditorialBackdrop";
import { Magnetic } from "./MotionPrimitives";
import { EDITORIAL_EASE, LineReveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Projects() {
  const [copied, setCopied] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(FEATURED_PROJECT.liveUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API may be unavailable in restricted contexts.
    }
  };

  return (
    <section
      id="project"
      className="film-grain relative overflow-hidden bg-charcoal py-20 text-ivory sm:py-24 md:py-30"
    >
      {/* Soft cyan & ice-blue backlight behind showcase */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 h-[38rem] w-[62rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(56,217,245,0.12)_0%,rgba(165,233,255,0.06)_42%,transparent_74%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="architectural-grid pointer-events-none absolute inset-0 opacity-65"
        style={{
          maskImage:
            "radial-gradient(ellipse 80% 72% at 50% 42%, #000 28%, transparent 100%), linear-gradient(to bottom, #000 0%, #000 68%, transparent 98%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 72% at 50% 42%, #000 28%, transparent 100%), linear-gradient(to bottom, #000 0%, #000 68%, transparent 98%)",
          maskComposite: "intersect",
          WebkitMaskComposite: "source-in",
        }}
      />

      <EditorialBackdrop variant="project" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            index="01"
            eyebrow="Featured Project"
            title="KLOTHÉ"
            accent="KÜHL."
            magnify
          />
          <span className="inline-flex w-fit items-center gap-2.5 border border-electric/35 bg-electric/[0.08] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-gold-soft backdrop-blur-md">
            <span
              className="h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_8px_rgba(56,217,245,0.85)]"
              aria-hidden="true"
            />
            Live Demo
          </span>
        </div>

        <motion.article
          ref={frameRef}
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
          className="luxury-card group relative overflow-hidden p-4 sm:p-6 md:p-9"
        >
          {/* Top chrome-violet specular line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet/70 to-transparent"
          />

          {/* Outer pedestal frame + cinematic parallax preview */}
          <a
            href={FEATURED_PROJECT.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${FEATURED_PROJECT.title} live preview`}
            className="block overflow-hidden border border-silver/15 bg-void shadow-[0_40px_100px_-34px_rgba(0,0,0,0.95)] transition-colors duration-500 group-hover:border-violet/45"
          >
            <div className="flex items-center justify-between border-b border-silver/10 bg-surface/95 px-4 py-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-silver/25" />
                <span className="h-2 w-2 rounded-full bg-violet/60" />
                <span className="h-2 w-2 rounded-full bg-electric/70" />
              </div>
              <span className="truncate px-3 font-mono text-[10px] tracking-[0.16em] text-ash">
                klothe-kuhl-store.vercel.app
              </span>
              <ArrowUpRight
                className="h-3.5 w-3.5 shrink-0 text-gold transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </div>

            <motion.div
              initial={
                shouldReduceMotion
                  ? undefined
                  : { clipPath: "inset(10% 0% 0% 0%)", opacity: 0.65 }
              }
              whileInView={
                shouldReduceMotion
                  ? undefined
                  : { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }
              }
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.95, ease: EDITORIAL_EASE }}
              className="relative aspect-[16/9] w-full overflow-hidden"
            >
              <motion.div
                style={shouldReduceMotion ? undefined : { y: imageY }}
                className="relative -top-[6%] h-[112%] w-full"
              >
                <Image
                  src={FEATURED_PROJECT.imageSrc}
                  alt={FEATURED_PROJECT.imageAlt}
                  fill
                  preload
                  fetchPriority="high"
                  sizes="(max-width: 1152px) 100vw, 1100px"
                  className="object-cover brightness-[0.92] contrast-[1.06] saturate-[0.92] transition-transform duration-[1100ms] ease-out group-hover:scale-[1.045]"
                />
              </motion.div>

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void/75 via-transparent to-void/15" />

              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-4 left-4 h-5 w-5 border-t border-l border-gold-soft/75 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-4 bottom-4 h-5 w-5 border-r border-b border-electric/80 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />

              <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden items-end justify-between p-6 md:flex">
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-ivory">
                  Editorial Storefront · {FEATURED_PROJECT.index}
                </span>
                <span className="border border-silver/30 bg-void/65 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-gold-soft backdrop-blur-md transition-colors duration-300 group-hover:border-violet group-hover:bg-ivory group-hover:text-obsidian">
                  Open Live Demo ↗
                </span>
              </div>
            </motion.div>
          </a>

          {/* Editorial metadata & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.72, delay: 0.14, ease: EDITORIAL_EASE }}
            className="mt-8 grid grid-cols-1 gap-8 md:mt-10 md:grid-cols-12 md:items-end"
          >
            <div className="md:col-span-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-gold">
                {FEATURED_PROJECT.category}
              </p>
              <p className="mt-3 max-w-2xl text-[15px] leading-[1.85] text-bone sm:text-base">
                {FEATURED_PROJECT.description}
              </p>

              <ul
                aria-label="Technologies used"
                className="mt-6 flex flex-wrap gap-2"
              >
                {FEATURED_PROJECT.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="border border-silver/20 bg-surface/80 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-bone"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row md:col-span-5 md:justify-end">
              <Magnetic>
                <a
                  href={FEATURED_PROJECT.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 px-7 py-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.2em] sm:w-auto"
                >
                  <span>View Live Website</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Magnetic>

              <button
                type="button"
                onClick={handleCopyUrl}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 border border-silver/18 bg-obsidian/60 px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.16em] text-bone backdrop-blur-md transition-colors hover:border-violet/55 hover:text-gold-soft"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy URL</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>

          <LineReveal className="mt-8 bg-silver/12" />

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-smoke">
              Project {FEATURED_PROJECT.index} · {FEATURED_PROJECT.title}
            </span>
            <a
              href="#contact"
              className="gold-link inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-violet hover:text-gold-soft"
            >
              <span>Want a website like this? Let&apos;s talk</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
