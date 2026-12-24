"use client";

import { useRef, useState, type ChangeEvent } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Loader2,
  RotateCcw,
} from "lucide-react";
import { CONTACT, LAUNCH_OFFER } from "@/data/portfolio";
import { getFormspreeEndpoint } from "@/lib/formspree";
import {
  DEFAULT_QUOTE_DETAILS,
  DEFAULT_QUOTE_SELECTION,
  DESIGN_OPTIONS,
  FEATURE_OPTIONS,
  PAGE_OPTIONS,
  TIMELINE_OPTIONS,
  validateQuoteDetails,
  WEBSITE_TYPES,
  type FeatureId,
  type QuoteDetails,
  type QuoteDetailsErrors,
  type QuoteSelection,
} from "@/lib/quote";
import { EDITORIAL_EASE } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const STEPS = [
  { number: 1, short: "Type", title: "Website Type" },
  { number: 2, short: "Pages", title: "Number of Pages" },
  { number: 3, short: "Design", title: "Design Preference" },
  { number: 4, short: "Features", title: "Required Features" },
  { number: 5, short: "Details", title: "Project Details" },
  { number: 6, short: "Review", title: "Review & Submit" },
] as const;

type SubmitStatus = "idle" | "submitting" | "success" | "error";

interface QuoteCalculatorProps {
  /** Optional override (primarily for tests); defaults to NEXT_PUBLIC_FORMSPREE_FORM_ID. */
  formspreeFormId?: string;
}

export function QuoteCalculator({ formspreeFormId }: QuoteCalculatorProps = {}) {
  const [step, setStep] = useState<number>(1);
  const [selection, setSelection] = useState<QuoteSelection>(
    DEFAULT_QUOTE_SELECTION
  );
  const [details, setDetails] = useState<QuoteDetails>(DEFAULT_QUOTE_DETAILS);
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<QuoteDetailsErrors>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const submittingRef = useRef(false);

  const resolvedFormId =
    formspreeFormId ?? process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID;
  const formspreeEndpoint = getFormspreeEndpoint(resolvedFormId);
  const isSubmitting = status === "submitting";

  const selectedType =
    WEBSITE_TYPES.find((t) => t.id === selection.websiteType) ??
    WEBSITE_TYPES[1];
  const selectedPages =
    PAGE_OPTIONS.find((p) => p.id === selection.pageCount) ?? PAGE_OPTIONS[0];
  const selectedDesign =
    DESIGN_OPTIONS.find((d) => d.id === selection.design) ?? DESIGN_OPTIONS[0];
  const selectedFeatures = FEATURE_OPTIONS.filter((f) =>
    selection.features.includes(f.id)
  );

  const toggleFeature = (featureId: FeatureId) => {
    setSelection((prev) => {
      const exists = prev.features.includes(featureId);
      return {
        ...prev,
        features: exists
          ? prev.features.filter((id) => id !== featureId)
          : [...prev.features, featureId],
      };
    });
  };

  const handleDetailChange =
    (field: keyof QuoteDetails) =>
    (
      event: ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >
    ) => {
      const value = event.target.value;
      setDetails((prev) => ({ ...prev, [field]: value }));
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

  const handleContinue = () => {
    if (step === 5) {
      const validationErrors = validateQuoteDetails(details);
      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        return;
      }
      setErrors({});
    }
    setStep((prev) => Math.min(STEPS.length, prev + 1));
  };

  const handleBack = () => {
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleJumpToStep = (target: number) => {
    if (target <= step || target < 6) {
      setStep(target);
      return;
    }
    const validationErrors = validateQuoteDetails(details);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStep(5);
      return;
    }
    setErrors({});
    setStep(6);
  };

  const handleStartOver = () => {
    setStep(1);
    setSelection(DEFAULT_QUOTE_SELECTION);
    setDetails(DEFAULT_QUOTE_DETAILS);
    setHoneypot("");
    setErrors({});
    setStatus("idle");
    setFeedbackMessage("");
  };

  const handleSubmit = async () => {
    if (submittingRef.current || status === "submitting") {
      return;
    }

    const validationErrors = validateQuoteDetails(details);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStep(5);
      setStatus("error");
      setFeedbackMessage("Please complete the highlighted fields first.");
      return;
    }

    if (!formspreeEndpoint) {
      setStatus("error");
      setFeedbackMessage(
        "The enquiry form endpoint is not configured yet. Please add NEXT_PUBLIC_FORMSPREE_FORM_ID in .env.local, or email atulupmanyu478@gmail.com directly."
      );
      return;
    }

    submittingRef.current = true;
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
          formType: "Website Project Enquiry",
          _subject: `[Project Enquiry] ${selectedType.label} — ${details.name.trim()}`,
          _replyto: details.email.trim(),
          _gotcha: honeypot,
          websiteType: selectedType.label,
          pageCount: selectedPages.label,
          designPreference: selectedDesign.label,
          requiredFeatures:
            selectedFeatures.length > 0
              ? selectedFeatures.map((f) => f.label).join(", ")
              : "None selected",
          expectedTimeline: details.timeline,
          projectDescription: details.description.trim(),
          name: details.name.trim(),
          email: details.email.trim(),
          phone: details.phone.trim() || "Not provided",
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
          "Unable to send your enquiry right now. Please try again shortly.";
        setStatus("error");
        setFeedbackMessage(apiError);
        return;
      }

      setStatus("success");
      setFeedbackMessage(
        "Your project requirements have been received. I'll review everything and get back to you to discuss the best solution for your business."
      );
    } catch {
      setStatus("error");
      setFeedbackMessage(
        "A network error occurred while sending your enquiry. Please check your connection and try again."
      );
    } finally {
      submittingRef.current = false;
    }
  };

  const progressPercent = (step / STEPS.length) * 100;

  return (
    <section
      id="quote"
      className="film-grain relative overflow-hidden bg-charcoal py-20 text-ivory sm:py-24 md:py-28"
    >
      <div
        aria-hidden="true"
        className="architectural-grid pointer-events-none absolute inset-0 opacity-50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/4 h-96 w-96 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(56,217,245,0.11)_0%,transparent_72%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(165,233,255,0.09)_0%,transparent_72%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col gap-5 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            index="03"
            eyebrow="Project Enquiry Builder"
            title="Tell Me About"
            accent="Your Project."
          />
          <button
            type="button"
            onClick={handleStartOver}
            className="inline-flex min-h-[44px] w-fit items-center gap-2 border border-ivory/15 bg-obsidian/60 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ash transition-colors hover:border-gold/50 hover:text-gold"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Start Over</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Multi-step Requirement Form */}
          <div className="lg:col-span-8">
            <div className="luxury-card relative overflow-hidden p-5 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/55 to-transparent"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3 left-3 h-3 w-3 border-t border-l border-gold/40"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-3 bottom-3 h-3 w-3 border-r border-b border-gold/40"
              />

              {/* Progress Bar & Clickable Step Navigation */}
              <div className="mb-8">
                <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
                  <span className="text-gold">
                    Step 0{step} of 0{STEPS.length}
                  </span>
                  <span className="text-ash">{STEPS[step - 1].title}</span>
                </div>

                <div
                  className="h-[2px] w-full overflow-hidden bg-ivory/10"
                  role="progressbar"
                  aria-valuenow={step}
                  aria-valuemin={1}
                  aria-valuemax={STEPS.length}
                  aria-label="Project enquiry progress"
                >
                  <motion.div
                    animate={{ scaleX: progressPercent / 100 }}
                    transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                    style={{ transformOrigin: "left center" }}
                    className="h-full w-full bg-gradient-to-r from-violet via-electric to-gold-soft"
                  />
                </div>

                <div className="mt-4 hidden grid-cols-6 gap-2 sm:grid">
                  {STEPS.map((item) => {
                    const isCurrent = item.number === step;
                    const isCompleted = item.number < step;
                    return (
                      <button
                        key={item.number}
                        type="button"
                        onClick={() => handleJumpToStep(item.number)}
                        aria-current={isCurrent ? "step" : undefined}
                        className={`min-h-[36px] border px-2 py-1.5 font-mono text-[9px] uppercase tracking-[0.16em] transition-colors ${
                          isCurrent
                            ? "border-gold bg-gold/[0.1] text-gold-soft"
                            : isCompleted
                              ? "border-ivory/20 text-ivory hover:border-gold/50"
                              : "border-ivory/[0.08] text-smoke hover:border-ivory/20 hover:text-ash"
                        }`}
                      >
                        0{item.number} {item.short}
                      </button>
                    );
                  })}
                </div>
              </div>

              {status === "success" ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="border border-gold/35 bg-gold/[0.05] p-6 sm:p-9"
                >
                  <div className="flex items-center gap-2.5 text-gold">
                    <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em]">
                      Enquiry Sent
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif text-3xl font-light text-ivory sm:text-4xl">
                    Thank you, {details.name.trim() || "friend"}.
                  </h3>
                  <p className="mt-3 max-w-xl text-[15px] leading-[1.8] text-bone">
                    {feedbackMessage}
                  </p>
                  <div className="mt-6 border-t border-ivory/10 pt-5 font-mono text-[11px] text-ash">
                    <p>
                      Summary:{" "}
                      <span className="text-ivory">
                        {selectedType.label} · {selectedPages.label} ·{" "}
                        {selectedDesign.label}
                      </span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleStartOver}
                    className="mt-7 inline-flex min-h-[48px] items-center gap-2 border border-gold/50 px-6 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-gold-soft transition-colors hover:bg-gold hover:text-obsidian"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Start Another Enquiry</span>
                  </button>
                </div>
              ) : (
                <>
                  {/* Honeypot field */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="enquiry-company-website">
                      Leave this field blank
                    </label>
                    <input
                      id="enquiry-company-website"
                      type="text"
                      name="_gotcha"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  <motion.div
                    key={step}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                  >
                    {/* Step 1: Website Type */}
                    {step === 1 ? (
                      <div>
                        <h3 className="font-serif text-3xl font-light text-ivory">
                          What kind of website do you need?
                        </h3>
                        <p className="mt-2 text-sm text-ash">
                          Choose the option that fits your business best.
                        </p>
                        <div
                          role="radiogroup"
                          aria-label="Website type"
                          className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2"
                        >
                          {WEBSITE_TYPES.map((type) => {
                            const active = selection.websiteType === type.id;
                            return (
                              <button
                                key={type.id}
                                type="button"
                                role="radio"
                                aria-checked={active}
                                onClick={() =>
                                  setSelection((prev) => ({
                                    ...prev,
                                    websiteType: type.id,
                                  }))
                                }
                                className={`flex min-h-[112px] flex-col justify-between border p-5 text-left transition-colors ${
                                  active
                                    ? "border-gold bg-gold/[0.08]"
                                    : "border-ivory/10 bg-obsidian/55 hover:border-ivory/25"
                                }`}
                              >
                                <div className="flex w-full items-center justify-between gap-2">
                                  <span className="font-serif text-2xl text-ivory">
                                    {type.label}
                                  </span>
                                  <span
                                    className={`flex h-5 w-5 shrink-0 items-center justify-center border ${
                                      active
                                        ? "border-gold bg-gold text-obsidian"
                                        : "border-ivory/25"
                                    }`}
                                  >
                                    {active ? (
                                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                    ) : null}
                                  </span>
                                </div>
                                <p className="mt-3 text-xs leading-relaxed text-ash">
                                  {type.description}
                                </p>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ) : null}

                    {/* Step 2: Number of Pages */}
                    {step === 2 ? (
                      <div>
                        <h3 className="font-serif text-3xl font-light text-ivory">
                          How many pages do you expect?
                        </h3>
                        <p className="mt-2 text-sm text-ash">
                          We can refine the exact sitemap once we discuss your
                          goals.
                        </p>
                        <div
                          role="radiogroup"
                          aria-label="Number of pages"
                          className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2"
                        >
                          {PAGE_OPTIONS.map((opt) => {
                            const active = selection.pageCount === opt.id;
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                role="radio"
                                aria-checked={active}
                                onClick={() =>
                                  setSelection((prev) => ({
                                    ...prev,
                                    pageCount: opt.id,
                                  }))
                                }
                                className={`flex min-h-[108px] flex-col justify-between border p-5 text-left transition-colors ${
                                  active
                                    ? "border-gold bg-gold/[0.08]"
                                    : "border-ivory/10 bg-obsidian/55 hover:border-ivory/25"
                                }`}
                              >
                                <div className="flex w-full items-center justify-between gap-2">
                                  <span className="font-serif text-2xl text-ivory">
                                    {opt.label}
                                  </span>
                                  <span
                                    className={`flex h-5 w-5 shrink-0 items-center justify-center border ${
                                      active
                                        ? "border-gold bg-gold text-obsidian"
                                        : "border-ivory/25"
                                    }`}
                                  >
                                    {active ? (
                                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                    ) : null}
                                  </span>
                                </div>
                                <p className="mt-3 text-xs leading-relaxed text-ash">
                                  {opt.description}
                                </p>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ) : null}

                    {/* Step 3: Design Preference */}
                    {step === 3 ? (
                      <div>
                        <h3 className="font-serif text-3xl font-light text-ivory">
                          What design direction do you prefer?
                        </h3>
                        <p className="mt-2 text-sm text-ash">
                          All options are mobile-responsive by default.
                        </p>
                        <div
                          role="radiogroup"
                          aria-label="Design preference"
                          className="mt-6 grid grid-cols-1 gap-3.5"
                        >
                          {DESIGN_OPTIONS.map((opt) => {
                            const active = selection.design === opt.id;
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                role="radio"
                                aria-checked={active}
                                onClick={() =>
                                  setSelection((prev) => ({
                                    ...prev,
                                    design: opt.id,
                                  }))
                                }
                                className={`flex items-center justify-between gap-4 border p-5 text-left transition-colors ${
                                  active
                                    ? "border-gold bg-gold/[0.08]"
                                    : "border-ivory/10 bg-obsidian/55 hover:border-ivory/25"
                                }`}
                              >
                                <div>
                                  <p className="font-serif text-2xl text-ivory">
                                    {opt.label}
                                  </p>
                                  <p className="mt-1 text-xs leading-relaxed text-ash">
                                    {opt.description}
                                  </p>
                                </div>
                                <span
                                  className={`flex h-5 w-5 shrink-0 items-center justify-center border ${
                                    active
                                      ? "border-gold bg-gold text-obsidian"
                                      : "border-ivory/25"
                                  }`}
                                >
                                  {active ? (
                                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                  ) : null}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ) : null}

                    {/* Step 4: Required Features */}
                    {step === 4 ? (
                      <div>
                        <h3 className="font-serif text-3xl font-light text-ivory">
                          Select any features you need
                        </h3>
                        <p className="mt-2 text-sm text-ash">
                          Optional — choose as many as fit your project.
                        </p>
                        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                          {FEATURE_OPTIONS.map((feature) => {
                            const checked = selection.features.includes(
                              feature.id
                            );
                            return (
                              <button
                                key={feature.id}
                                type="button"
                                role="checkbox"
                                aria-checked={checked}
                                onClick={() => toggleFeature(feature.id)}
                                className={`flex min-h-[92px] flex-col justify-between border p-4 text-left transition-colors ${
                                  checked
                                    ? "border-gold bg-gold/[0.08]"
                                    : "border-ivory/10 bg-obsidian/55 hover:border-ivory/25"
                                }`}
                              >
                                <div className="flex w-full items-start justify-between gap-3">
                                  <span className="font-medium text-ivory">
                                    {feature.label}
                                  </span>
                                  <span
                                    className={`flex h-5 w-5 shrink-0 items-center justify-center border ${
                                      checked
                                        ? "border-gold bg-gold text-obsidian"
                                        : "border-ivory/25"
                                    }`}
                                  >
                                    {checked ? (
                                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                    ) : null}
                                  </span>
                                </div>
                                <span className="mt-2 text-xs leading-relaxed text-ash">
                                  {feature.description}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ) : null}

                    {/* Step 5: Project Details */}
                    {step === 5 ? (
                      <div>
                        <h3 className="font-serif text-3xl font-light text-ivory">
                          Share your project details
                        </h3>
                        <p className="mt-2 text-sm text-ash">
                          Tell me about your goals so I can suggest the right
                          approach.
                        </p>

                        <div className="mt-6 space-y-5">
                          <div>
                            <label
                              htmlFor="quote-description"
                              className="block font-mono text-[10px] uppercase tracking-[0.2em] text-bone"
                            >
                              Project Description{" "}
                              <span className="text-gold">*</span>
                            </label>
                            <textarea
                              id="quote-description"
                              rows={3}
                              value={details.description}
                              onChange={handleDetailChange("description")}
                              aria-invalid={Boolean(errors.description)}
                              aria-describedby={
                                errors.description
                                  ? "quote-description-error"
                                  : undefined
                              }
                              placeholder="What does your business do, and what should this website achieve?"
                              className={`mt-2 w-full resize-none border-b bg-transparent py-2.5 text-sm text-ivory placeholder:text-ash focus:outline-none ${
                                errors.description
                                  ? "border-gold"
                                  : "border-ivory/15 focus:border-gold"
                              }`}
                            />
                            {errors.description ? (
                              <p
                                id="quote-description-error"
                                role="alert"
                                className="mt-1.5 font-mono text-[10px] text-gold-soft"
                              >
                                {errors.description}
                              </p>
                            ) : null}
                          </div>

                          <div>
                            <label
                              htmlFor="quote-timeline"
                              className="block font-mono text-[10px] uppercase tracking-[0.2em] text-bone"
                            >
                              Expected Timeline{" "}
                              <span className="text-gold">*</span>
                            </label>
                            <select
                              id="quote-timeline"
                              value={details.timeline}
                              onChange={handleDetailChange("timeline")}
                              className="mt-2 w-full border-b border-ivory/15 bg-charcoal py-3 text-sm text-ivory focus:border-gold focus:outline-none"
                            >
                              {TIMELINE_OPTIONS.map((option) => (
                                <option
                                  key={option}
                                  value={option}
                                  className="bg-charcoal text-ivory"
                                >
                                  {option}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                            <div>
                              <label
                                htmlFor="quote-name"
                                className="block font-mono text-[10px] uppercase tracking-[0.2em] text-bone"
                              >
                                Name <span className="text-gold">*</span>
                              </label>
                              <input
                                id="quote-name"
                                type="text"
                                autoComplete="name"
                                value={details.name}
                                onChange={handleDetailChange("name")}
                                aria-invalid={Boolean(errors.name)}
                                aria-describedby={
                                  errors.name ? "quote-name-error" : undefined
                                }
                                placeholder="Your full name"
                                className={`mt-2 w-full border-b bg-transparent py-2.5 text-sm text-ivory placeholder:text-ash focus:outline-none ${
                                  errors.name
                                    ? "border-gold"
                                    : "border-ivory/15 focus:border-gold"
                                }`}
                              />
                              {errors.name ? (
                                <p
                                  id="quote-name-error"
                                  role="alert"
                                  className="mt-1.5 font-mono text-[10px] text-gold-soft"
                                >
                                  {errors.name}
                                </p>
                              ) : null}
                            </div>

                            <div>
                              <label
                                htmlFor="quote-email"
                                className="block font-mono text-[10px] uppercase tracking-[0.2em] text-bone"
                              >
                                Email <span className="text-gold">*</span>
                              </label>
                              <input
                                id="quote-email"
                                type="email"
                                autoComplete="email"
                                value={details.email}
                                onChange={handleDetailChange("email")}
                                aria-invalid={Boolean(errors.email)}
                                aria-describedby={
                                  errors.email ? "quote-email-error" : undefined
                                }
                                placeholder="you@example.com"
                                className={`mt-2 w-full border-b bg-transparent py-2.5 text-sm text-ivory placeholder:text-ash focus:outline-none ${
                                  errors.email
                                    ? "border-gold"
                                    : "border-ivory/15 focus:border-gold"
                                }`}
                              />
                              {errors.email ? (
                                <p
                                  id="quote-email-error"
                                  role="alert"
                                  className="mt-1.5 font-mono text-[10px] text-gold-soft"
                                >
                                  {errors.email}
                                </p>
                              ) : null}
                            </div>
                          </div>

                          <div>
                            <label
                              htmlFor="quote-phone"
                              className="block font-mono text-[10px] uppercase tracking-[0.2em] text-bone"
                            >
                              Phone / WhatsApp{" "}
                              <span className="text-smoke">(Optional)</span>
                            </label>
                            <input
                              id="quote-phone"
                              type="tel"
                              autoComplete="tel"
                              value={details.phone}
                              onChange={handleDetailChange("phone")}
                              aria-invalid={Boolean(errors.phone)}
                              aria-describedby={
                                errors.phone ? "quote-phone-error" : undefined
                              }
                              placeholder="+91 ..."
                              className={`mt-2 w-full border-b bg-transparent py-2.5 text-sm text-ivory placeholder:text-ash focus:outline-none ${
                                errors.phone
                                  ? "border-gold"
                                  : "border-ivory/15 focus:border-gold"
                              }`}
                            />
                            {errors.phone ? (
                              <p
                                id="quote-phone-error"
                                role="alert"
                                className="mt-1.5 font-mono text-[10px] text-gold-soft"
                              >
                                {errors.phone}
                              </p>
                            ) : null}
                          </div>
                        </div>
                      </div>
                    ) : null}

                    {/* Step 6: Review & Submit */}
                    {step === 6 ? (
                      <div>
                        <h3 className="font-serif text-3xl font-light text-ivory">
                          Review your enquiry
                        </h3>
                        <p className="mt-2 text-sm text-ash">
                          Double-check your requirements before sending.
                        </p>

                        <dl className="mt-6 divide-y divide-ivory/[0.08] border border-ivory/10 bg-obsidian/55 px-5">
                          <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:justify-between">
                            <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-smoke">
                              Website Type
                            </dt>
                            <dd className="text-sm text-ivory">
                              {selectedType.label}
                            </dd>
                          </div>
                          <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:justify-between">
                            <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-smoke">
                              Pages
                            </dt>
                            <dd className="text-sm text-ivory">
                              {selectedPages.label}
                            </dd>
                          </div>
                          <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:justify-between">
                            <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-smoke">
                              Design
                            </dt>
                            <dd className="text-sm text-ivory">
                              {selectedDesign.label}
                            </dd>
                          </div>
                          <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:justify-between sm:gap-4">
                            <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-smoke">
                              Features
                            </dt>
                            <dd className="text-sm text-ivory sm:text-right">
                              {selectedFeatures.length > 0
                                ? selectedFeatures
                                    .map((f) => f.label)
                                    .join(", ")
                                : "None selected"}
                            </dd>
                          </div>
                          <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:justify-between">
                            <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-smoke">
                              Timeline
                            </dt>
                            <dd className="text-sm text-ivory">
                              {details.timeline}
                            </dd>
                          </div>
                          <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:justify-between">
                            <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-smoke">
                              Contact
                            </dt>
                            <dd className="text-sm text-ivory sm:text-right">
                              {details.name} · {details.email}
                              {details.phone.trim()
                                ? ` · ${details.phone.trim()}`
                                : ""}
                            </dd>
                          </div>
                          <div className="py-3.5">
                            <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-smoke">
                              Description
                            </dt>
                            <dd className="mt-1.5 text-sm leading-relaxed text-bone">
                              {details.description}
                            </dd>
                          </div>
                        </dl>

                        {status === "error" && feedbackMessage ? (
                          <div
                            role="alert"
                            aria-live="polite"
                            className="mt-5 flex items-start gap-3 border border-gold/35 bg-obsidian/80 p-4"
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
                      </div>
                    ) : null}
                  </motion.div>

                  {/* Step Controls */}
                  <div className="mt-8 flex flex-col-reverse gap-3 border-t border-ivory/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="button"
                      onClick={handleBack}
                      disabled={step === 1 || isSubmitting}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-ivory/15 bg-transparent px-5 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-ivory transition-colors hover:border-gold/50 hover:text-gold disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Back</span>
                    </button>

                    {step < STEPS.length ? (
                      <button
                        type="button"
                        onClick={handleContinue}
                        className="btn-gold inline-flex min-h-[50px] items-center justify-center gap-2.5 px-7 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.2em]"
                      >
                        <span>Continue</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleSubmit}
                        disabled={isSubmitting}
                        className="btn-gold inline-flex min-h-[50px] items-center justify-center gap-2.5 px-7 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.2em] disabled:cursor-not-allowed disabled:opacity-65"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2
                              className="h-4 w-4 animate-spin"
                              aria-hidden="true"
                            />
                            <span>Sending Enquiry...</span>
                          </>
                        ) : (
                          <>
                            <span>Submit Project Enquiry</span>
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Right: Selected Requirements Summary (No Public Pricing) */}
          <aside
            aria-label="Selected project requirements"
            className="lg:sticky lg:top-24 lg:col-span-4"
          >
            <div className="luxury-card relative overflow-hidden p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/55 to-transparent"
              />

              <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-gold">
                Your Project Summary
              </p>

              <p className="mt-3 font-serif text-3xl font-light leading-[1.08] text-ivory">
                Tailored to your business &amp; budget.
              </p>

              <p className="mt-3 text-xs leading-relaxed text-bone">
                Have an idea in mind? Let&apos;s discuss your requirements and
                find the right solution for your business.
              </p>

              <div className="my-6 h-px bg-ivory/[0.08]" />

              <dl className="space-y-3 text-sm">
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-smoke">
                    Type
                  </dt>
                  <dd className="text-right text-ivory">{selectedType.label}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-smoke">
                    Pages
                  </dt>
                  <dd className="text-right text-ivory">{selectedPages.label}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-smoke">
                    Design
                  </dt>
                  <dd className="text-right text-ivory">{selectedDesign.label}</dd>
                </div>
                <div className="border-t border-ivory/[0.08] pt-3">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-smoke">
                    Features
                  </dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {selectedFeatures.length > 0 ? (
                      selectedFeatures.map((feature) => (
                        <span
                          key={feature.id}
                          className="border border-silver/20 bg-surface/85 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-ivory"
                        >
                          {feature.label}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-smoke">None selected yet</span>
                    )}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-col gap-2.5 border-t border-ivory/[0.08] pt-6">
                <a
                  href="#contact"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 border border-gold/50 bg-gold/[0.08] px-5 py-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-gold-soft transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-obsidian"
                >
                  <span>Send an Enquiry</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={LAUNCH_OFFER.secondaryCtaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 border border-violet/45 bg-surface/75 px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ivory transition-colors hover:border-violet hover:bg-violet/15 hover:text-gold-soft"
                >
                  <span>Message on Instagram</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
