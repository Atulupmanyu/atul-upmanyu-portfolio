"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Gauge,
  Layers,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Zap,
} from "lucide-react";
import { FEATURED_PROJECT } from "@/data/portfolio";
import { BorderGlow } from "./BorderGlow";
import { EditorialBackdrop } from "./EditorialBackdrop";
import { LiquidChrome } from "./LiquidChrome";
import { LogoLoop, type LogoItem } from "./LogoLoop";
import { Magnetic } from "./MotionPrimitives";
import { EDITORIAL_EASE, LineReveal, StaggerGroup, StaggerItem } from "./Reveal";
import ScrollExpand from "./ScrollExpand";
import { SectionHeading } from "./SectionHeading";
import { ShinyText } from "./ShinyText";

const CRAFT_ITEMS: LogoItem[] = [
  {
    node: (
      <span className="inline-flex items-center gap-2.5 border border-silver/15 bg-surface/75 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-bone backdrop-blur-md">
        <Code2 className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
        TypeScript Ready
      </span>
    ),
    title: "TypeScript Ready",
  },
  {
    node: (
      <span className="inline-flex items-center gap-2.5 border border-silver/15 bg-surface/75 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-bone backdrop-blur-md">
        <Sparkles className="h-3.5 w-3.5 text-[#d5bd9a]" aria-hidden="true" />
        Editorial UI
      </span>
    ),
    title: "Editorial UI",
  },
  {
    node: (
      <span className="inline-flex items-center gap-2.5 border border-silver/15 bg-surface/75 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-bone backdrop-blur-md">
        <Smartphone className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
        Mobile-First Layouts
      </span>
    ),
    title: "Mobile-First Layouts",
  },
  {
    node: (
      <span className="inline-flex items-center gap-2.5 border border-silver/15 bg-surface/75 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-bone backdrop-blur-md">
        <Gauge className="h-3.5 w-3.5 text-[#d5bd9a]" aria-hidden="true" />
        Performance Tuned
      </span>
    ),
    title: "Performance Tuned",
  },
  {
    node: (
      <span className="inline-flex items-center gap-2.5 border border-silver/15 bg-surface/75 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-bone backdrop-blur-md">
        <Layers className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
        Clean Architecture
      </span>
    ),
    title: "Clean Architecture",
  },
  {
    node: (
      <span className="inline-flex items-center gap-2.5 border border-silver/15 bg-surface/75 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-bone backdrop-blur-md">
        <Search className="h-3.5 w-3.5 text-[#d5bd9a]" aria-hidden="true" />
        SEO Structured
      </span>
    ),
    title: "SEO Structured",
  },
  {
    node: (
      <span className="inline-flex items-center gap-2.5 border border-silver/15 bg-surface/75 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-bone backdrop-blur-md">
        <ShieldCheck className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
        Accessible Markup
      </span>
    ),
    title: "Accessible Markup",
  },
  {
    node: (
      <span className="inline-flex items-center gap-2.5 border border-silver/15 bg-surface/75 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-bone backdrop-blur-md">
        <Zap className="h-3.5 w-3.5 text-[#d5bd9a]" aria-hidden="true" />
        Fast Deployments
      </span>
    ),
    title: "Fast Deployments",
  },
];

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
      className="film-grain relative overflow-x-clip bg-charcoal py-20 text-ivory sm:py-24 md:py-30"
    >
      {/* Soft cyan & ice-blue backlight behind showcase */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 h-[38rem] w-[62rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(56,217,245,0.12)_0%,rgba(165,233,255,0.06)_42%,transparent_74%)] blur-3xl"
      />
      {/* Subtle zero-dependency liquid chrome aura (desktop WebGL2 only, unmounted offscreen) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-10 h-[44rem] overflow-hidden"
        style={{
          maskImage:
            "radial-gradient(ellipse 72% 62% at 50% 44%, #000 18%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 72% 62% at 50% 44%, #000 18%, transparent 78%)",
        }}
      >
        <LiquidChrome
          color="#a5e9ff"
          speed={0.14}
          amplitude={0.28}
          frequencyX={2.4}
          frequencyY={2.4}
          detail={3}
          thickness={1.2}
          depth={0.85}
          roughness={0.38}
          exposure={0.72}
          rippleStrength={0.65}
          tilt={0.7}
          opacity={0.2}
        />
      </div>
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
            <ShinyText
              text="Live Demo"
              color="#a5e9ff"
              shineColor="#f5f9fc"
              speed={3.0}
              delay={2.8}
              shineWidth={50}
            />
          </span>
        </div>

        {/* React Bits ScrollExpand-TS-TW — cinematic sticky scroll-expanding showcase */}
        <a
          href={FEATURED_PROJECT.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${FEATURED_PROJECT.title} live preview`}
          className="group relative block focus-visible:outline focus-visible:outline-1 focus-visible:outline-gold"
        >
          <ScrollExpand
            src={FEATURED_PROJECT.imageSrc}
            mediaType="image"
            alt={FEATURED_PROJECT.imageAlt}
            title={FEATURED_PROJECT.title}
            scrollHint="Scroll to expand"
            startWidth={68}
            startHeight={76}
            startRadius={18}
            endRadius={2}
            mediaZoom={1.24}
            scrollDistance={0.55}
            holdDistance={0.14}
            smoothing={0.12}
            overlayScrim={0.78}
            useWindowScroll
            stickyTop={82}
            stageHeightRatio={0.72}
            enterLead={0.34}
            titleClassName="font-serif font-light italic tracking-[-0.025em] text-[#f5f1e9]"
            frameClassName="border border-silver/20 bg-void shadow-[0_40px_100px_-34px_rgba(0,0,0,0.95)]"
          >
            <div className="flex w-full flex-wrap items-end justify-between gap-4 border-t border-ivory/25 pt-4 [text-shadow:0_2px_14px_rgba(0,0,0,0.65)]">
              <div className="text-left">
                <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[#e8d2b0]">
                  Editorial Storefront · {FEATURED_PROJECT.index}
                </span>
                <span className="mt-1 block font-serif text-2xl font-light text-ivory sm:text-3xl">
                  {FEATURED_PROJECT.title}
                </span>
              </div>
              <span className="inline-flex items-center gap-2 border border-silver/35 bg-void/70 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-gold-soft backdrop-blur-md transition-colors duration-300 group-hover:border-gold group-hover:bg-ivory group-hover:text-obsidian">
                Open Live Demo ↗
              </span>
            </div>
          </ScrollExpand>
        </a>

        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.78, ease: EDITORIAL_EASE }}
          className="group relative mt-8 sm:mt-10"
        >
          <BorderGlow
            borderRadius={0}
            backgroundColor="#0b0e14"
            borderColor="rgba(216, 226, 236, 0.14)"
            colors={["#38d9f5", "#a5e9ff", "#d5bd9a"]}
            glowColor="189 90 59"
            glowRadius={30}
            glowIntensity={0.34}
            fillOpacity={0.12}
            className="luxury-card"
            contentClassName="relative z-[1] overflow-hidden p-5 sm:p-7 md:p-9"
          >
            {/* Top chrome-cyan specular line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet/70 to-transparent"
            />

            {/* Editorial metadata & CTA */}
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
              <div className="md:col-span-7">
                <div className="flex flex-wrap items-center gap-3">
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-gold">
                    {FEATURED_PROJECT.category}
                  </p>
                  <span className="hidden h-3 w-px bg-silver/20 sm:inline-block" aria-hidden="true" />
                  <span className="font-mono text-[10px] tracking-[0.14em] text-ash">
                    klothe-kuhl-store.vercel.app
                  </span>
                </div>
                <p className="mt-3 max-w-2xl text-[15px] leading-[1.85] text-bone sm:text-base">
                  {FEATURED_PROJECT.description}
                </p>

                <StaggerGroup stagger={0.055} className="mt-6">
                  <ul
                    aria-label="Technologies used"
                    className="flex flex-wrap gap-2"
                  >
                    {FEATURED_PROJECT.technologies.map((tech) => (
                      <StaggerItem
                        key={tech}
                        as="li"
                        y={10}
                        className="border border-silver/20 bg-surface/80 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-bone"
                      >
                        {tech}
                      </StaggerItem>
                    ))}
                  </ul>
                </StaggerGroup>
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
          </div>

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
          </BorderGlow>
        </motion.article>

        {/* Subtle hover-pausable craft standards marquee (React Bits LogoLoop) */}
        <div className="mt-10 border-y border-silver/10 py-3">
          <LogoLoop
            logos={CRAFT_ITEMS}
            speed={28}
            gap={14}
            logoHeight={34}
            pauseOnHover
            fadeOut
            fadeOutWidth={0.08}
            intro={false}
            ariaLabel="Engineering and design standards"
          />
        </div>
      </div>
    </section>
  );
}
