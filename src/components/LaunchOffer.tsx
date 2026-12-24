"use client";

import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { LAUNCH_OFFER } from "@/data/portfolio";
import { EDITORIAL_EASE } from "./Reveal";

export function LaunchOffer() {
  return (
    <section
      id="launch-offer"
      aria-label="Special Launch Offer"
      className="relative border-t border-ivory/[0.06] bg-obsidian py-10 text-ivory sm:py-12 md:py-14"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
          className="luxury-card relative overflow-hidden px-6 py-8 sm:px-9 sm:py-10 md:px-12 md:py-11"
        >
          {/* Delicate top and bottom champagne-gold accent hairlines */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/55 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent"
          />

          {/* Subtle ambient gold glow inside card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(198,169,114,0.1)_0%,transparent_70%)] blur-xl"
          />

          <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div className="lg:col-span-8">
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-gold">
                  {LAUNCH_OFFER.eyebrow}
                </span>
                <span className="inline-flex items-center gap-2 border border-gold/35 bg-gold/[0.06] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-gold-soft">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-gold"
                    aria-hidden="true"
                  />
                  {LAUNCH_OFFER.availabilityLabel}
                </span>
              </div>

              <h2 className="font-serif text-[clamp(2rem,4.2vw,3.15rem)] leading-[1.04] tracking-[-0.02em] text-ivory">
                {LAUNCH_OFFER.headline}{" "}
                <em className="font-serif italic text-gold">
                  {LAUNCH_OFFER.headlineAccent}
                </em>
              </h2>

              <p className="mt-3.5 max-w-2xl text-[15px] leading-[1.75] text-ash sm:text-base">
                {LAUNCH_OFFER.description}
              </p>

              <ul
                aria-label="Included website types"
                className="mt-5 flex flex-wrap items-center gap-2"
              >
                {LAUNCH_OFFER.highlights.map((item) => (
                  <li
                    key={item}
                    className="border border-ivory/10 bg-ivory/[0.025] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-bone/85"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col items-start lg:col-span-4 lg:items-end">
              <a
                href={LAUNCH_OFFER.ctaHref}
                className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 bg-gold px-7 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-obsidian transition-colors duration-300 hover:bg-gold-soft sm:w-auto"
              >
                <span>{LAUNCH_OFFER.ctaLabel}</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
