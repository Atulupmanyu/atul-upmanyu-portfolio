"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { LAUNCH_OFFER } from "@/data/portfolio";
import { EDITORIAL_EASE } from "./Reveal";

export function LaunchOffer() {
  return (
    <section
      id="launch-offer"
      aria-label="Special Offer"
      className="relative border-t border-ivory/[0.06] bg-obsidian py-12 text-ivory sm:py-14 md:py-16"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.72, ease: EDITORIAL_EASE }}
          className="relative border border-gold/25 bg-gradient-to-br from-surface-elevated/95 via-charcoal/95 to-obsidian p-1.5 sm:p-2"
        >
          {/* Double-framed invitation card */}
          <div className="relative overflow-hidden border border-ivory/[0.07] bg-obsidian/55 px-6 py-9 sm:px-10 sm:py-11 md:px-12 md:py-12">
            {/* Corner architectural ticks */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-3 left-3 h-3 w-3 border-t border-l border-gold/55"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-3 bottom-3 h-3 w-3 border-r border-b border-gold/55"
            />

            {/* Soft warm spotlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(200,171,116,0.12)_0%,transparent_72%)] blur-2xl"
            />

            <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
              <div className="lg:col-span-7">
                <div className="mb-5 flex flex-wrap items-center gap-3.5">
                  <span className="inline-flex items-center gap-2 border border-gold/40 bg-gold/[0.08] px-3 py-1 font-mono text-[9px] uppercase tracking-[0.22em] text-gold-soft">
                    <span
                      className="h-1.5 w-1.5 rotate-45 bg-gold"
                      aria-hidden="true"
                    />
                    {LAUNCH_OFFER.availabilityLabel}
                  </span>
                </div>

                <h2 className="font-serif text-[clamp(2.2rem,4.6vw,3.6rem)] font-light leading-[1] tracking-[-0.02em] text-ivory">
                  {LAUNCH_OFFER.headline}{" "}
                  <em className="font-serif font-normal italic text-gold">
                    {LAUNCH_OFFER.headlineAccent}
                  </em>
                </h2>

                <p className="mt-4 max-w-2xl text-[15px] leading-[1.78] text-bone/85 sm:text-base">
                  {LAUNCH_OFFER.description}
                </p>

                <p className="mt-3 max-w-2xl text-sm leading-[1.7] text-ash">
                  {LAUNCH_OFFER.supportingLine}
                </p>

                <ul
                  aria-label="Available website types"
                  className="mt-6 flex flex-wrap items-center gap-2.5"
                >
                  {LAUNCH_OFFER.highlights.map((item) => (
                    <li
                      key={item}
                      className="border border-ivory/10 bg-ivory/[0.025] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-bone/90"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col lg:items-end">
                <a
                  href={LAUNCH_OFFER.primaryCtaHref}
                  className="btn-gold group inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 px-7 py-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.2em] sm:w-auto lg:w-64"
                >
                  <span>{LAUNCH_OFFER.primaryCtaLabel}</span>
                  <ArrowDownRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={LAUNCH_OFFER.secondaryCtaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 border border-ivory/18 bg-obsidian/70 px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-ivory transition-all duration-300 hover:border-gold/55 hover:bg-surface hover:text-gold sm:w-auto lg:w-64"
                >
                  <span>{LAUNCH_OFFER.secondaryCtaLabel}</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
