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
      className="relative border-t border-ivory/[0.06] bg-obsidian py-18 text-ivory sm:py-22 md:py-26"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col gap-5 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            index="02"
            eyebrow="Services"
            title="What I"
            accent="build."
          />
          <Reveal delay={0.08}>
            <a
              href="#contact"
              className="gold-link inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-gold"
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
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.6,
                  delay: 0.06 * idx,
                  ease: EDITORIAL_EASE,
                }}
                className="luxury-card group flex min-h-[240px] flex-col justify-between p-6 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.2em] text-gold">
                    {service.index}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center border border-ivory/10 bg-ivory/[0.025] text-gold transition-colors duration-300 group-hover:border-gold/50">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <div className="mt-8">
                  <h3 className="font-serif text-[1.85rem] leading-[1.08] tracking-[-0.015em] text-ivory transition-colors duration-300 group-hover:text-gold-soft">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.75] text-ash">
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
