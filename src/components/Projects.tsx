"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { FEATURED_PROJECT } from "@/data/portfolio";
import { EDITORIAL_EASE, LineReveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Projects() {
  const [copied, setCopied] = useState(false);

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
      className="film-grain relative border-t border-ivory/[0.06] bg-charcoal py-16 text-ivory sm:py-22 md:py-26"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            index="01"
            eyebrow="Featured Project"
            title="KLOTHÉ"
            accent="KÜHL."
          />
          <span className="inline-flex w-fit items-center gap-2 border border-gold/30 bg-gold/[0.06] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-gold-soft">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
            Live Demo
          </span>
        </div>

        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.72, ease: EDITORIAL_EASE }}
          className="luxury-card group relative overflow-hidden p-4 sm:p-6 md:p-8"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/45 to-transparent"
          />

          {/* Dominant cinematic browser preview */}
          <a
            href={FEATURED_PROJECT.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${FEATURED_PROJECT.title} live preview`}
            className="block overflow-hidden border border-ivory/[0.1] bg-void transition-colors duration-400 group-hover:border-gold/35"
          >
            <div className="flex items-center justify-between border-b border-ivory/[0.08] bg-surface px-4 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-ivory/15" />
                <span className="h-2 w-2 rounded-full bg-ivory/15" />
                <span className="h-2 w-2 rounded-full bg-gold/55" />
              </div>
              <span className="truncate px-3 font-mono text-[10px] tracking-[0.14em] text-ash">
                klothe-kuhl-store.vercel.app
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-gold transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </div>

            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <Image
                src={FEATURED_PROJECT.imageSrc}
                alt={FEATURED_PROJECT.imageAlt}
                fill
                preload
                fetchPriority="high"
                sizes="(max-width: 1152px) 100vw, 1100px"
                className="object-cover brightness-[0.9] contrast-[1.06] saturate-[0.9] transition-transform duration-[1000ms] ease-out group-hover:scale-[1.035]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void/55 via-transparent to-transparent" />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-4 left-4 h-4 w-4 border-t border-l border-gold/50 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-4 bottom-4 h-4 w-4 border-r border-b border-gold/50 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
            </div>
          </a>

          {/* Concise project details + strong live CTA */}
          <div className="mt-7 grid grid-cols-1 gap-8 md:mt-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold">
                {FEATURED_PROJECT.category}
              </p>
              <p className="mt-3 max-w-2xl text-[15px] leading-[1.8] text-bone/85 sm:text-base">
                {FEATURED_PROJECT.description}
              </p>

              <ul
                aria-label="Technologies used"
                className="mt-5 flex flex-wrap gap-2"
              >
                {FEATURED_PROJECT.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="border border-ivory/10 bg-ivory/[0.03] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ash"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row md:col-span-5 md:justify-end">
              <a
                href={FEATURED_PROJECT.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-gold px-7 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-obsidian transition-colors duration-300 hover:bg-gold-soft"
              >
                <span>View Live Website</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyUrl}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-ivory/15 bg-transparent px-4 py-3.5 font-mono text-[11px] uppercase tracking-[0.16em] text-bone transition-colors hover:border-gold/50 hover:text-gold"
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
          </div>

          <LineReveal className="mt-7 bg-ivory/[0.08]" />

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-smoke">
              Project {FEATURED_PROJECT.index} · {FEATURED_PROJECT.title}
            </span>
            <a
              href="#contact"
              className="gold-link inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-gold-soft"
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
