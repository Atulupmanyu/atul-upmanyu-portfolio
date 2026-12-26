"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
} from "lucide-react";
import { CONTACT } from "@/data/portfolio";
import {
  getFormspreeEndpoint,
  validateEnquiry,
  type EnquiryErrors,
  type EnquiryFields,
} from "@/lib/formspree";
import { BorderGlow } from "./BorderGlow";
import { EditorialBackdrop } from "./EditorialBackdrop";
import { Magnetic } from "./MotionPrimitives";
import { EDITORIAL_EASE, LineReveal, Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { SoftAurora } from "./SoftAurora";

type SubmitStatus = "idle" | "submitting" | "success" | "error";

const INITIAL_FIELDS: EnquiryFields = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

interface ContactProps {
  /** Optional override (primarily for tests); defaults to NEXT_PUBLIC_FORMSPREE_FORM_ID. */
  formspreeFormId?: string;
}

export function Contact({ formspreeFormId }: ContactProps = {}) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [fields, setFields] = useState<EnquiryFields>(INITIAL_FIELDS);
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [feedbackMessage, setFeedbackMessage] = useState<string>("");
  const [submittedEmail, setSubmittedEmail] = useState<string>("");
  const submittingRef = useRef(false);
  const shouldReduceMotion = useReducedMotion();

  const resolvedFormId =
    formspreeFormId ?? process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID;
  const formspreeEndpoint = getFormspreeEndpoint(resolvedFormId);
  const isSubmitting = status === "submitting";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard API may be unavailable in restricted contexts.
    }
  };

  const handleFieldChange =
    (field: keyof EnquiryFields) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = event.target.value;
      setFields((prev) => ({ ...prev, [field]: value }));
      if (errors[field]) {
        setErrors((prev) => {
          const next = { ...prev };
          delete next[field];
          return next;
        });
      }
      if (status === "error") {
        setStatus("idle");
        setFeedbackMessage("");
      }
    };

  const handleResetToForm = () => {
    setStatus("idle");
    setFeedbackMessage("");
    setErrors({});
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (submittingRef.current || status === "submitting") {
      return;
    }

    const validationErrors = validateEnquiry(fields);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus("error");
      setFeedbackMessage("Please review the highlighted fields and try again.");
      return;
    }

    if (!formspreeEndpoint) {
      setStatus("error");
      setFeedbackMessage(
        "The enquiry form endpoint is not configured yet. Please add NEXT_PUBLIC_FORMSPREE_FORM_ID in .env.local, or email directly at atulupmanyu478@gmail.com."
      );
      return;
    }

    submittingRef.current = true;
    setErrors({});
    setStatus("submitting");
    setFeedbackMessage("");

    try {
      const response = await fetch(formspreeEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: fields.name.trim(),
          email: fields.email.trim(),
          subject: fields.subject.trim(),
          _subject: `[Portfolio] ${fields.subject.trim()}`,
          message: fields.message.trim(),
          _replyto: fields.email.trim(),
          _gotcha: honeypot,
        }),
      });

      let payload: { error?: string; errors?: { message?: string }[] } | null =
        null;
      try {
        payload = (await response.json()) as {
          error?: string;
          errors?: { message?: string }[];
        };
      } catch {
        payload = null;
      }

      if (!response.ok) {
        const apiError =
          payload?.errors
            ?.map((item) => item.message)
            .filter(Boolean)
            .join(" ") ||
          payload?.error ||
          "Unable to send your message right now. Please try again in a moment.";
        setStatus("error");
        setFeedbackMessage(apiError);
        return;
      }

      setSubmittedEmail(fields.email.trim());
      setFields(INITIAL_FIELDS);
      setHoneypot("");
      setStatus("success");
      setFeedbackMessage(
        "Thank you for reaching out. Your enquiry has been delivered and I will respond soon."
      );
    } catch {
      setStatus("error");
      setFeedbackMessage(
        "A network error occurred while sending your message. Please check your connection and try again."
      );
    } finally {
      submittingRef.current = false;
    }
  };

  return (
    <section
      id="contact"
      className="film-grain relative scroll-mt-8 overflow-hidden bg-obsidian pt-14 pb-20 text-ivory sm:pt-16 sm:pb-24 md:pt-16 md:pb-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 right-1/4 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(56,217,245,0.11)_0%,transparent_72%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/4 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(165,233,255,0.09)_0%,transparent_72%)] blur-3xl"
      />
      {/* Subtle atmospheric cyan & champagne aurora finale (desktop WebGL2 only, unmounted offscreen) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          maskImage:
            "radial-gradient(ellipse 88% 78% at 50% 56%, #000 18%, transparent 82%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 88% 78% at 50% 56%, #000 18%, transparent 82%)",
        }}
      >
        <SoftAurora
          speed={0.26}
          scale={1.35}
          brightness={0.9}
          color1="#38d9f5"
          color2="#d5bd9a"
          noiseFrequency={2.0}
          noiseAmplitude={0.85}
          bandHeight={0.48}
          bandSpread={1.15}
          spectrum={0.14}
          tilt={-7}
          mouseInfluence={0.18}
          clickPulse={false}
          opacity={0.26}
        />
      </div>

      <EditorialBackdrop variant="contact" />
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12">
          <SectionHeading
            index="04"
            eyebrow="Contact"
            title={CONTACT.heading}
            accent={CONTACT.headingAccent}
          />
          <Reveal delay={0.06}>
            <p className="mt-5 max-w-xl text-[15px] leading-[1.8] text-bone sm:text-base">
              {CONTACT.description}
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Direct Email & Social Links */}
          <div className="lg:col-span-5">
            <Reveal delay={0.08}>
              <div className="luxury-card p-6">
                <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-gold">
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  Direct Email
                </span>

                <div className="mt-4 flex flex-col gap-3.5">
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="break-all font-serif text-2xl text-ivory transition-colors hover:text-gold"
                  >
                    {CONTACT.email}
                  </a>
                  <motion.button
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex min-h-[44px] w-fit items-center gap-2 border border-ivory/15 bg-ivory/[0.03] px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ivory transition-colors hover:border-gold/55 hover:text-gold"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </motion.button>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-8">
                <span className="block pb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-gold">
                  Socials
                </span>
                <LineReveal className="bg-ivory/12" />
                <ul className="divide-y divide-ivory/[0.08]">
                  {CONTACT.socials.map((social, idx) => (
                    <motion.li
                      key={social.id}
                      initial={shouldReduceMotion ? false : { opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{
                        duration: 0.55,
                        delay: 0.06 * idx,
                        ease: EDITORIAL_EASE,
                      }}
                    >
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between py-4 transition-all duration-300 hover:pl-1.5"
                      >
                        <div>
                          <p className="font-serif text-2xl text-ivory transition-colors group-hover:text-gold-soft">
                            {social.label}
                          </p>
                          <p className="font-mono text-[11px] text-ash">
                            {social.handle}
                          </p>
                        </div>
                        <ArrowUpRight className="h-4 w-4 text-violet transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold-soft" aria-hidden="true" />
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Right: Working Formspree Enquiry Form */}
          <div id="contact-form" className="lg:col-span-7">
            <Reveal delay={0.1}>
              <BorderGlow
                borderRadius={0}
                backgroundColor="#0b0e14"
                borderColor="rgba(216, 226, 236, 0.14)"
                colors={["#38d9f5", "#a5e9ff", "#d5bd9a"]}
                glowColor="189 90 59"
                glowRadius={26}
                glowIntensity={0.32}
                fillOpacity={0.1}
                className="luxury-card"
                contentClassName="relative z-[1] overflow-hidden p-6 sm:p-8"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet/65 to-transparent"
                />

                <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-serif text-2xl text-ivory sm:text-3xl">
                    Send an enquiry
                  </h3>
                  <span className="border border-ivory/12 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-ash">
                    {formspreeEndpoint ? "Direct Delivery" : "Setup Pending"}
                  </span>
                </div>

                {status === "success" ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="border border-gold/35 bg-gold/[0.05] p-6 sm:p-8"
                  >
                    <div className="flex items-center gap-2.5 text-gold">
                      <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                      <span className="font-mono text-[10px] uppercase tracking-[0.22em]">
                        Message Sent
                      </span>
                    </div>
                    <h4 className="mt-4 font-serif text-3xl text-ivory">
                      Enquiry received.
                    </h4>
                    <p className="mt-3 text-[15px] leading-[1.75] text-bone">
                      {feedbackMessage}
                    </p>
                    {submittedEmail ? (
                      <p className="mt-3 font-mono text-[11px] text-ash">
                        Confirmation reply address: {submittedEmail}
                      </p>
                    ) : null}
                    <motion.button
                      whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                      type="button"
                      onClick={handleResetToForm}
                      className="mt-6 inline-flex min-h-[44px] items-center border border-gold/45 bg-transparent px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-gold-soft transition-colors hover:bg-gold hover:text-obsidian"
                    >
                      Send Another Message
                    </motion.button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate>
                    {/* Honeypot field for basic spam filtering */}
                    <div className="sr-only" aria-hidden="true">
                      <label htmlFor="contact-company-website">
                        Leave this field blank
                      </label>
                      <input
                        id="contact-company-website"
                        type="text"
                        name="_gotcha"
                        tabIndex={-1}
                        autoComplete="off"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                      />
                    </div>

                    <motion.div
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{ duration: 0.5, delay: 0.04, ease: EDITORIAL_EASE }}
                      className="grid grid-cols-1 gap-6 sm:grid-cols-2"
                    >
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block font-mono text-[10px] uppercase tracking-[0.22em] text-bone"
                        >
                          Name <span className="text-gold">*</span>
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          required
                          disabled={isSubmitting}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={
                            errors.name ? "contact-name-error" : undefined
                          }
                          value={fields.name}
                          onChange={handleFieldChange("name")}
                          placeholder="Your name"
                          className={`mt-2 w-full border-b bg-transparent py-3 text-sm text-ivory placeholder:text-ash transition-colors duration-300 focus:outline-none disabled:opacity-50 ${
                            errors.name
                              ? "border-gold focus:border-gold-soft"
                              : "border-ivory/15 hover:border-ivory/35 focus:border-gold"
                          }`}
                        />
                        {errors.name ? (
                          <p
                            id="contact-name-error"
                            role="alert"
                            className="mt-2 font-mono text-[10px] text-gold-soft"
                          >
                            {errors.name}
                          </p>
                        ) : null}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block font-mono text-[10px] uppercase tracking-[0.22em] text-bone"
                        >
                          Email <span className="text-gold">*</span>
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          required
                          disabled={isSubmitting}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={
                            errors.email ? "contact-email-error" : undefined
                          }
                          value={fields.email}
                          onChange={handleFieldChange("email")}
                          placeholder="you@example.com"
                          className={`mt-2 w-full border-b bg-transparent py-3 text-sm text-ivory placeholder:text-ash transition-colors duration-300 focus:outline-none disabled:opacity-50 ${
                            errors.email
                              ? "border-gold focus:border-gold-soft"
                              : "border-ivory/15 hover:border-ivory/35 focus:border-gold"
                          }`}
                        />
                        {errors.email ? (
                          <p
                            id="contact-email-error"
                            role="alert"
                            className="mt-2 font-mono text-[10px] text-gold-soft"
                          >
                            {errors.email}
                          </p>
                        ) : null}
                      </div>
                    </motion.div>

                    <motion.div
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{ duration: 0.5, delay: 0.1, ease: EDITORIAL_EASE }}
                      className="mt-6"
                    >
                      <label
                        htmlFor="contact-subject"
                        className="block font-mono text-[10px] uppercase tracking-[0.22em] text-bone"
                      >
                        Subject <span className="text-gold">*</span>
                      </label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        required
                        disabled={isSubmitting}
                        aria-invalid={Boolean(errors.subject)}
                        aria-describedby={
                          errors.subject ? "contact-subject-error" : undefined
                        }
                        value={fields.subject}
                        onChange={handleFieldChange("subject")}
                        placeholder="Business website, e-commerce store, landing page..."
                        className={`mt-2 w-full border-b bg-transparent py-3 text-sm text-ivory placeholder:text-ash transition-colors duration-300 focus:outline-none disabled:opacity-50 ${
                          errors.subject
                            ? "border-gold focus:border-gold-soft"
                            : "border-ivory/15 hover:border-ivory/35 focus:border-gold"
                        }`}
                      />
                      {errors.subject ? (
                        <p
                          id="contact-subject-error"
                          role="alert"
                          className="mt-2 font-mono text-[10px] text-gold-soft"
                        >
                          {errors.subject}
                        </p>
                      ) : null}
                    </motion.div>

                    <motion.div
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{ duration: 0.5, delay: 0.16, ease: EDITORIAL_EASE }}
                      className="mt-6"
                    >
                      <label
                        htmlFor="contact-message"
                        className="block font-mono text-[10px] uppercase tracking-[0.22em] text-bone"
                      >
                        Message <span className="text-gold">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        required
                        rows={4}
                        disabled={isSubmitting}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={
                          errors.message ? "contact-message-error" : undefined
                        }
                        value={fields.message}
                        onChange={handleFieldChange("message")}
                        placeholder="Tell me about your project..."
                        className={`mt-2 w-full resize-none border-b bg-transparent py-3 text-sm text-ivory placeholder:text-ash transition-colors duration-300 focus:outline-none disabled:opacity-50 ${
                          errors.message
                            ? "border-gold focus:border-gold-soft"
                            : "border-ivory/15 hover:border-ivory/35 focus:border-gold"
                        }`}
                      />
                      {errors.message ? (
                        <p
                          id="contact-message-error"
                          role="alert"
                          className="mt-2 font-mono text-[10px] text-gold-soft"
                        >
                          {errors.message}
                        </p>
                      ) : null}
                    </motion.div>

                    {status === "error" && feedbackMessage ? (
                      <div
                        role="alert"
                        aria-live="polite"
                        className="mt-6 flex items-start gap-3 border border-gold/35 bg-obsidian/75 p-4"
                      >
                        <AlertCircle
                          className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                          aria-hidden="true"
                        />
                        <div className="space-y-1">
                          <p className="font-mono text-[11px] leading-relaxed text-bone">
                            {feedbackMessage}
                          </p>
                          <a
                            href={`mailto:${CONTACT.email}`}
                            className="inline-block font-mono text-[10px] uppercase tracking-[0.16em] text-gold underline underline-offset-4 hover:text-gold-soft"
                          >
                            Email {CONTACT.email} directly
                          </a>
                        </div>
                      </div>
                    ) : null}

                    <motion.div
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{ duration: 0.5, delay: 0.22, ease: EDITORIAL_EASE }}
                      className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <Magnetic className="w-full sm:w-auto">
                        <motion.button
                          whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                          type="submit"
                          disabled={isSubmitting}
                          className="btn-gold group inline-flex min-h-[50px] w-full items-center justify-center gap-3 px-7 py-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.2em] disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
                        >
                          {isSubmitting ? (
                            <>
                              <Loader2
                                className="h-4 w-4 animate-spin"
                                aria-hidden="true"
                              />
                              <span>Sending...</span>
                            </>
                          ) : (
                            <>
                              <span>Send Enquiry</span>
                              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                            </>
                          )}
                        </motion.button>
                      </Magnetic>

                      <p className="font-mono text-[10px] text-smoke">
                        {formspreeEndpoint
                          ? "Delivered to Atul's inbox."
                          : "Add NEXT_PUBLIC_FORMSPREE_FORM_ID in .env.local."}
                      </p>
                    </motion.div>
                  </form>
                )}
              </BorderGlow>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
