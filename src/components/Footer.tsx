"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { CONTACT, NAV_LINKS, PROFILE } from "@/data/portfolio";
import { EditorialBackdrop } from "./EditorialBackdrop";
import { MagneticText, MagneticTextGroup } from "./MagneticText";
import { EDITORIAL_EASE } from "./Reveal";

export function Footer() {
  const year = new Date().getFullYear();
  const shouldReduceMotion = useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="film-grain relative overflow-hidden border-t border-[#d5bd9a]/20 bg-[linear-gradient(180deg,#11100e_0%,#090807_55%,#040403_100%)] pt-16 pb-10 text-[#f3ebdd] sm:pt-22">
      {/* Delicate top champagne hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#d5bd9a]/55 to-transparent"
      />

      {/* Subtle drifting champagne metallic ambient light */}
      <motion.div
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? undefined
            : { x: ["-6%", "8%", "-6%"], opacity: [0.65, 1, 0.65] }
        }
        transition={
          shouldReduceMotion
            ? undefined
            : { duration: 14, repeat: Infinity, ease: "easeInOut" }
        }
        className="pointer-events-none absolute bottom-0 left-1/3 h-60 w-[46rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(213,189,154,0.16)_0%,rgba(213,189,154,0.035)_48%,transparent_75%)] blur-3xl"
      />

      <EditorialBackdrop variant="footer" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 pb-12 md:flex-row md:items-end">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#d5bd9a]">
              {PROFILE.role}
            </p>
            <motion.p
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, y: 22, letterSpacing: "0.06em" }
              }
              whileInView={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 1, y: 0, letterSpacing: "-0.03em" }
              }
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 1.15, delay: 0.08, ease: EDITORIAL_EASE }}
              className="mt-3 font-serif text-[clamp(3.2rem,9.5vw,6.8rem)] font-light leading-[0.88] text-[#f3ebdd]"
            >
              <MagneticTextGroup radius={154} maxScale={1.34} lift={8}>
                <MagneticText
                  text={PROFILE.name}
                  baseColor="#f3ebdd"
                  activeColor="#d5bd9a"
                />
              </MagneticTextGroup>
            </motion.p>
          </motion.div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="group inline-flex min-h-[46px] w-fit items-center gap-3 border border-[#d5bd9a]/30 bg-[#141311]/70 px-5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#f3ebdd] transition-colors duration-300 hover:border-[#d5bd9a] hover:bg-[#d5bd9a] hover:text-[#090807]"
          >
            <span>Back to top</span>
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Thin animated horizontal champagne divider */}
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 1.05, ease: EDITORIAL_EASE }}
          style={{ transformOrigin: "left center" }}
          className="h-px w-full bg-gradient-to-r from-[#d5bd9a]/45 via-[#f3ebdd]/12 to-transparent"
        />

        <div className="mt-8 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap gap-x-5 gap-y-2"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#b8b3aa] transition-colors duration-300 hover:text-[#f3ebdd]"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <span
              className="hidden h-3 w-px bg-[#f3ebdd]/15 sm:inline-block"
              aria-hidden="true"
            />

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {CONTACT.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#d5bd9a] transition-colors duration-300 hover:text-[#f3ebdd]"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#a6a096]">
            © {year} {PROFILE.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
