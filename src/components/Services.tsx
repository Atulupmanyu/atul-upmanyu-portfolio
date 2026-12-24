"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Globe, LayoutTemplate, ShoppingBag } from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/portfolio";
import { EDITORIAL_EASE, Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const ICON_MAP: Record<ServiceItem["icon"], typeof Globe> = {
  globe: Globe,
  bag: ShoppingBag,
  layout: LayoutTemplate,
};

export function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden border-t border-ivory/[0.06] bg-obsidian py-20 text-ivory sm:py-24 md:py-30"
    >
      {/* Subtle architectural background lines */}
      <div
        aria-hidden="true"
        className="architectural-grid pointer-events-none absolute inset-0 opacity-60"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col gap-5 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            index="02"
            eyebrow="Services"
            title="What I"
            accent="build."
          />
          <Reveal delay={0.08}>
            <a
              href="#contact"
              className="gold-link inline-flex min-h-[44px] items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-gold"
            >
              <span>Have a project? Let&apos;s talk.</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.icon];
            return (
              <motion.article
                key={service.index}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.68,
                  delay: 0.08 * idx,
                  ease: EDITORIAL_EASE,
                }}
                className="luxury-card group relative flex min-h-[290px] flex-col justify-between overflow-hidden p-7 sm:p-8"
              >
                {/* Expanding top gold accent rule on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-gold-deep via-gold to-gold-soft transition-transform duration-500 ease-out group-hover:scale-x-100"
                />

                {/* Giant ghosted serif backdrop numeral */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-2 -top-6 select-none font-serif text-[8.5rem] font-light leading-none text-ivory/[0.025] transition-colors duration-500 group-hover:text-gold/[0.06]"
                >
                  {service.index}
                </span>

                <div className="relative z-10 flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.22em] text-gold">
                    {service.index}
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center border border-ivory/12 bg-obsidian/70 text-gold transition-all duration-300 group-hover:border-gold/55 group-hover:bg-gold/10">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <div className="relative z-10 mt-10">
                  <h3 className="font-serif text-[2.15rem] font-light leading-[1.04] tracking-[-0.02em] text-ivory transition-colors duration-300 group-hover:text-gold-soft">
                    {service.title}
                  </h3>
                  <p className="mt-3.5 text-sm leading-[1.78] text-ash transition-colors duration-300 group-hover:text-bone/85">
                    {service.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
