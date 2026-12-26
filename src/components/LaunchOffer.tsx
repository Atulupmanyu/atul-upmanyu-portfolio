"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { LAUNCH_OFFER } from "@/data/portfolio";
import { BorderGlow } from "./BorderGlow";
import { EditorialBackdrop } from "./EditorialBackdrop";
import { Magnetic } from "./MotionPrimitives";
import { EDITORIAL_EASE, StaggerGroup, StaggerItem } from "./Reveal";
import { ShinyText } from "./ShinyText";

export function LaunchOffer() {
  return (
    <section
      id="launch-offer"
      aria-label="Special Offer"
      className="relative overflow-hidden bg-obsidian py-12 text-ivory sm:py-16 md:py-18"
    >
      {/* Soft cyan & ice-blue ambient background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/4 h-72 w-96 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(56,217,245,0.1)_0%,transparent_70%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-1/4 h-72 w-96 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(165,233,255,0.08)_0%,transparent_70%)] blur-3xl"
      />

      <EditorialBackdrop variant="offer" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.72, ease: EDITORIAL_EASE }}
          className="relative shadow-[0_32px_90px_-36px_rgba(56,217,245,0.22)]"
        >
          {/* Cursor-reactive hairline glow panel */}
          <BorderGlow
            borderRadius={0}
            backgroundColor="#0b0e14"
            borderColor="rgba(56, 217, 245, 0.24)"
            colors={["#38d9f5", "#a5e9ff", "#d5bd9a"]}
            glowColor="189 90 59"
            glowRadius={28}
            glowIntensity={0.38}
            fillOpacity={0.14}
            contentClassName="relative z-[1] overflow-hidden bg-gradient-to-br from-surface-elevated/92 via-charcoal/90 to-obsidian/96 px-6 py-9 backdrop-blur-2xl sm:px-10 sm:py-11 md:px-12 md:py-12"
          >
            {/* Corner architectural ticks */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-3 left-3 h-3.5 w-3.5 border-t border-l border-gold/60"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-3 bottom-3 h-3.5 w-3.5 border-r border-b border-electric/60"
            />

            {/* Soft internal sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 right-0 h-72 w-80 rounded-full bg-[radial-gradient(circle,rgba(56,217,245,0.13)_0%,rgba(165,233,255,0.06)_45%,transparent_72%)] blur-2xl"
            />

            <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
              <div className="lg:col-span-7">
                <div className="mb-5 flex flex-wrap items-center gap-3.5">
                  <span className="inline-flex items-center gap-2 border border-violet/40 bg-violet/[0.12] px-3 py-1 font-mono text-[9px] uppercase tracking-[0.22em] text-gold-soft">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_8px_rgba(56,217,245,0.85)]"
                      aria-hidden="true"
                    />
                    <ShinyText
                      text={LAUNCH_OFFER.availabilityLabel}
                      color="#a5e9ff"
                      shineColor="#f5f9fc"
                      speed={3.2}
                      delay={2.8}
                      shineWidth={50}
                    />
                  </span>
                </div>

                <h2 className="font-serif text-[clamp(2.2rem,4.6vw,3.6rem)] font-light leading-[1] tracking-[-0.02em] text-ivory">
                  {LAUNCH_OFFER.headline}{" "}
                  <em className="font-serif font-normal italic text-gold">
                    <ShinyText
                      text={LAUNCH_OFFER.headlineAccent}
                      color="#38d9f5"
                      shineColor="#e8f9ff"
                      speed={3.6}
                      delay={3.2}
                      shineWidth={55}
                    />
                  </em>
                </h2>

                <p className="mt-4 max-w-2xl text-[15px] leading-[1.78] text-bone sm:text-base">
                  {LAUNCH_OFFER.description}
                </p>

                <p className="mt-3 max-w-2xl text-sm leading-[1.7] text-ash">
                  {LAUNCH_OFFER.supportingLine}
                </p>

                <StaggerGroup stagger={0.07} delayChildren={0.12}>
                  <ul
                    aria-label="Available website types"
                    className="mt-6 flex flex-wrap items-center gap-2.5"
                  >
                    {LAUNCH_OFFER.highlights.map((item) => (
                      <StaggerItem
                        key={item}
                        as="li"
                        y={10}
                        className="border border-silver/20 bg-surface/80 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-bone"
                      >
                        {item}
                      </StaggerItem>
                    ))}
                  </ul>
                </StaggerGroup>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col lg:items-end">
                <Magnetic className="w-full sm:w-auto lg:w-64">
                  <a
                    href={LAUNCH_OFFER.primaryCtaHref}
                    className="btn-gold group inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 px-7 py-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.2em]"
                  >
                    <span>{LAUNCH_OFFER.primaryCtaLabel}</span>
                    <ArrowDownRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </Magnetic>

                <Magnetic className="w-full sm:w-auto lg:w-64">
                  <a
                    href={LAUNCH_OFFER.secondaryCtaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 border border-silver/20 bg-obsidian/70 px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-ivory backdrop-blur-md transition-all duration-300 hover:border-electric/60 hover:bg-surface hover:text-gold-soft"
                  >
                    <span>{LAUNCH_OFFER.secondaryCtaLabel}</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </Magnetic>
              </div>
            </div>
          </BorderGlow>
        </motion.div>
      </div>
    </section>
  );
}
