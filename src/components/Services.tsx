"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Globe, LayoutTemplate, ShoppingBag } from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/portfolio";
import { EditorialBackdrop } from "./EditorialBackdrop";
import { MagneticText, MagneticTextGroup } from "./MagneticText";
import { TiltCard } from "./MotionPrimitives";
import { EDITORIAL_EASE, Reveal } from "./Reveal";
import { Threads } from "./Threads";

const ICON_MAP: Record<ServiceItem["icon"], typeof Globe> = {
  globe: Globe,
  bag: ShoppingBag,
  layout: LayoutTemplate,
};

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const centerCardY = useTransform(scrollYProgress, [0, 1], [16, -16]);
  const outerCardY = useTransform(scrollYProgress, [0, 1], [-8, 8]);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative overflow-hidden border-b border-[#8e7d67]/50 bg-[linear-gradient(160deg,#c1b39e_0%,#b5a58d_54%,#a99a83_100%)] py-22 text-[#17212b] sm:py-28 md:py-32"
    >
      {/* Subtle bronze silk contour threads behind cards (masked smoothly below transition seam) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          maskImage:
            "linear-gradient(to bottom, transparent 0%, transparent 16%, #000 38%, #000 88%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, transparent 16%, #000 38%, #000 88%, transparent 100%)",
        }}
      >
        <Threads
          color="#4a3c2c"
          accentColor="#8a6d48"
          amplitude={1.2}
          distance={0.44}
          lineCount={42}
          thickness={0.55}
          softness={1.1}
          speed={0.28}
          waves={0.95}
          angle={10}
          parting={0.28}
          taper={0.74}
          brightness={1.15}
          fade={0.3}
          opacity={0.3}
        />
      </div>
      {/* Subtle editorial grid — smoothly masked in from top so zero seam appears */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(23,33,43,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(23,33,43,0.045)_1px,transparent_1px)] bg-[size:80px_80px]"
        style={{
          maskImage:
            "radial-gradient(ellipse 80% 75% at 50% 52%, #000 32%, transparent 100%), linear-gradient(to bottom, transparent 0%, transparent 12%, #000 34%, #000 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 75% at 50% 52%, #000 32%, transparent 100%), linear-gradient(to bottom, transparent 0%, transparent 12%, #000 34%, #000 100%)",
          maskComposite: "intersect",
          WebkitMaskComposite: "source-in",
        }}
      />

      {/* Restrained warm champagne ambient wash — positioned cleanly inside bounds */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-[-8%] h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(213,189,154,0.34)_0%,transparent_72%)] blur-3xl sm:top-6 sm:h-96 sm:w-96"
        style={{
          maskImage: "linear-gradient(to bottom, transparent 0%, #000 36%, #000 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, #000 36%, #000 100%)",
        }}
      />

      <EditorialBackdrop variant="services" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col gap-6 sm:mb-16 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <div className="mb-5 flex items-center gap-3.5 font-mono text-[10px] font-bold uppercase tracking-[0.28em] sm:text-[11px]">
              <span className="text-[#1f8a9c]">02</span>
              <span className="inline-block h-px w-10 bg-[#8a7864]/55" />
              <span className="text-[#6b5b49]">Services</span>
            </div>
            <h2 className="font-tech text-[clamp(2.85rem,6.4vw,5.2rem)] font-bold leading-[0.94] tracking-[-0.04em] text-[#17212b]">
              <MagneticTextGroup radius={134} maxScale={1.32} lift={7}>
                <MagneticText
                  text="What I"
                  baseColor="#17212b"
                  activeColor="#5c4529"
                />{" "}
                <span className="text-[#8a6d48]">
                  <MagneticText
                    text="build."
                    baseColor="#8a6d48"
                    activeColor="#17212b"
                  />
                </span>
              </MagneticTextGroup>
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <a
              href="#contact"
              className="group inline-flex min-h-[48px] items-center gap-2 border-b-2 border-[#17212b] pb-1 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#17212b] transition-colors duration-300 hover:border-[#38bfd0] hover:text-[#1b7a8a]"
            >
              <span>Have a project? Let&apos;s talk.</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </Reveal>
        </div>

        {/* Premium dark charcoal/navy service cards with fine champagne borders */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.icon];
            return (
              <motion.div
                key={service.index}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                style={
                  shouldReduceMotion
                    ? undefined
                    : { y: idx === 1 ? centerCardY : outerCardY }
                }
                transition={{
                  duration: 0.72,
                  delay: 0.1 * idx,
                  ease: EDITORIAL_EASE,
                }}
                className="h-full will-change-transform"
              >
                <TiltCard className="h-full">
                  <article className="group relative flex h-full min-h-[320px] flex-col justify-between overflow-hidden border border-[#d5bd9a]/40 bg-[linear-gradient(165deg,#1f2a36_0%,#17212b_56%,#111820_100%)] p-7 shadow-[0_26px_58px_-24px_rgba(23,33,43,0.44),inset_0_1px_0_rgba(243,235,221,0.12)] transition-all duration-400 hover:border-[#d5bd9a]/80 hover:shadow-[0_32px_68px_-20px_rgba(23,33,43,0.54)] sm:p-8">
                    {/* Fine expanding champagne-to-muted-cyan top rule */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-35 bg-gradient-to-r from-[#d5bd9a] via-[#f3ebdd] to-[#38bfd0] transition-transform duration-500 ease-out group-hover:scale-x-100"
                    />

                    {/* Subtle ghosted numeral */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-4 top-3 select-none font-tech text-[5.5rem] font-bold leading-none text-[#f3ebdd]/[0.05] transition-colors duration-400 group-hover:text-[#d5bd9a]/[0.12]"
                    >
                      {service.index}
                    </span>

                    <div className="relative z-10 flex items-center justify-between">
                      <span className="font-mono text-xs font-bold tracking-[0.22em] text-[#d5bd9a]">
                        {service.index}
                      </span>
                      <span className="flex h-12 w-12 items-center justify-center border border-[#d5bd9a]/35 bg-[#f3ebdd]/[0.06] text-[#d5bd9a] transition-all duration-300 group-hover:-rotate-6 group-hover:scale-110 group-hover:border-[#38bfd0]/70 group-hover:bg-[#38bfd0]/15 group-hover:text-[#f3ebdd]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </div>

                    <div className="relative z-10 mt-12">
                      <h3 className="font-tech text-[1.7rem] font-bold leading-[1.1] tracking-[-0.025em] text-[#f3ebdd] transition-colors duration-300 group-hover:text-[#d5bd9a] sm:text-[1.8rem]">
                        {service.title}
                      </h3>
                      <p className="mt-4 text-[15px] leading-[1.78] text-[#dfd6c7]">
                        {service.description}
                      </p>
                    </div>
                  </article>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
