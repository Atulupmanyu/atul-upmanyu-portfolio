"use client";

import { useRef, useState, type ChangeEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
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
import { EditorialBackdrop } from "./EditorialBackdrop";
import { MagneticText, MagneticTextGroup } from "./MagneticText";
import { Magnetic } from "./MotionPrimitives";
import { EDITORIAL_EASE, Reveal } from "./Reveal";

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
  const [stepDirection, setStepDirection] = useState<1 | -1>(1);
  const shouldReduceMotion = useReducedMotion();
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
    setStepDirection(1);
    setStep((prev) => Math.min(STEPS.length, prev + 1));
  };

  const handleBack = () => {
    setStepDirection(-1);
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleJumpToStep = (target: number) => {
    if (target <= step || target < 6) {
      setStepDirection(target >= step ? 1 : -1);
      setStep(target);
      return;
    }
    const validationErrors = validateQuoteDetails(details);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStepDirection(target >= 5 ? 1 : -1);
      setStep(5);
      return;
    }
    setErrors({});
    setStepDirection(1);
    setStep(6);
  };

  const handleStartOver = () => {
    setStepDirection(-1);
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
      className="relative overflow-hidden border-b border-[#6e5f4b]/55 bg-[linear-gradient(158deg,#b8a892_0%,#a4937c_54%,#917f67_100%)] py-22 text-[#17212b] sm:py-28 md:py-32"
    >
      {/* Subtle warm editorial grain dots */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(30,26,22,0.065)_1px,transparent_1px)] bg-[size:30px_30px] [mask-image:radial-gradient(ellipse_78%_70%_at_50%_40%,#000_25%,transparent_100%)]"
      />

      {/* Deep warm charcoal corner accent for visual depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-[32rem] w-[38rem] rounded-full bg-[radial-gradient(circle,rgba(36,30,25,0.28)_0%,rgba(54,45,36,0.1)_48%,transparent_76%)] blur-3xl"
      />

      {/* Muted champagne top-right glow (low brightness/saturation) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-6%] h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(218,201,175,0.3)_0%,rgba(155,136,110,0.08)_48%,transparent_74%)] blur-3xl"
      />

      <EditorialBackdrop variant="enquiry" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col gap-6 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <div className="mb-5 flex items-center gap-3.5 font-mono text-[10px] font-bold uppercase tracking-[0.28em] sm:text-[11px]">
              <span className="text-[#2f261d]">03</span>
              <span className="inline-block h-px w-10 bg-[#2b241d]/40" />
              <span className="text-[#3a3025]">Project Enquiry Builder</span>
            </div>
            <h2 className="font-tech text-[clamp(2.7rem,6.4vw,5.1rem)] font-bold leading-[0.94] tracking-[-0.04em] text-[#17212b]">
              <MagneticTextGroup radius={134} maxScale={1.32} lift={7}>
                <MagneticText
                  text="Tell Me About"
                  baseColor="#17212b"
                  activeColor="#5e472b"
                  reveal
                  revealInView
                  delayOffset={0.05}
                  stagger={0.022}
                />{" "}
                <span className="text-[#4a3c2c]">
                  <MagneticText
                    text="Your"
                    baseColor="#4a3c2c"
                    activeColor="#17212b"
                    reveal
                    revealInView
                    delayOffset={0.28}
                    stagger={0.022}
                  />{" "}
                </span>
                <span className="text-[#29221b]">
                  <MagneticText
                    text="Project."
                    baseColor="#29221b"
                    activeColor="#73593a"
                    reveal
                    revealInView
                    delayOffset={0.38}
                    stagger={0.022}
                  />
                </span>
              </MagneticTextGroup>
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="shrink-0">
            <button
              type="button"
              onClick={handleStartOver}
              className="inline-flex min-h-[44px] w-fit shrink-0 whitespace-nowrap items-center gap-2 border border-[#2b241d]/30 bg-[#e8decd]/85 px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#17212b] backdrop-blur-md transition-colors hover:border-[#6e573b] hover:bg-[#f0e7d8]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Start Over</span>
            </button>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start">
          {/* Left: Warm Ivory Glass-Like Multi-Step Enquiry Panel */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: -16, y: 16 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.72, ease: EDITORIAL_EASE }}
            className="lg:col-span-8"
          >
            <div className="relative overflow-hidden border border-[#8e7a60]/58 bg-[#ebe1d0]/93 p-5 shadow-[0_28px_68px_-28px_rgba(28,24,20,0.34),inset_0_1px_0_rgba(240,231,216,0.72)] backdrop-blur-xl sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#c8b28e] via-[#4a3e32]/75 to-[#8f7450]"
              />

              {/* Progress Bar & Clickable Step Navigation */}
              <div className="mb-8">
                <div className="mb-3 flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-[0.2em]">
                  <span className="text-[#5c4934]">
                    Step 0{step} of 0{STEPS.length}
                  </span>
                  <span className="text-[#5f503f]">{STEPS[step - 1].title}</span>
                </div>

                <div
                  className="h-[3px] w-full overflow-hidden bg-[#d4c5ae]"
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
                    className="h-full w-full bg-gradient-to-r from-[#17212b] via-[#5c4934] to-[#b89f78]"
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
                        className={`min-h-[36px] border px-2 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.14em] transition-colors ${
                          isCurrent
                            ? "border-[#17212b] bg-[#17212b] text-[#f1e9db]"
                            : isCompleted
                              ? "border-[#9f896c] bg-[#dfd2be] text-[#17212b] hover:border-[#5c4934]"
                              : "border-[#c9b89f] text-[#665645] hover:border-[#78634a] hover:text-[#17212b]"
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
                  className="border border-[#a89274] bg-[#e0d4c0] p-6 sm:p-9"
                >
                  <div className="flex items-center gap-2.5 text-[#5c4934]">
                    <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em]">
                      Enquiry Sent
                    </span>
                  </div>
                  <h3 className="mt-4 font-tech text-3xl font-bold text-[#17212b] sm:text-4xl">
                    Thank you, {details.name.trim() || "friend"}.
                  </h3>
                  <p className="mt-3 max-w-xl text-[15px] leading-[1.8] text-[#3d352c]">
                    {feedbackMessage}
                  </p>
                  <div className="mt-6 border-t border-[#c9b18e] pt-5 font-mono text-[11px] text-[#5e5040]">
                    <p>
                      Summary:{" "}
                      <span className="font-bold text-[#17212b]">
                        {selectedType.label} · {selectedPages.label} ·{" "}
                        {selectedDesign.label}
                      </span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleStartOver}
                    className="mt-7 inline-flex min-h-[48px] items-center gap-2 bg-[#17212b] px-6 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#f1e9db] transition-all hover:bg-[#26201a] hover:ring-1 hover:ring-[#c8b28e]/70"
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
                    initial={
                      shouldReduceMotion
                        ? false
                        : { opacity: 0, x: stepDirection * 18 }
                    }
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                  >
                    {/* Step 1: Website Type */}
                    {step === 1 ? (
                      <div>
                        <h3 className="font-tech text-2xl font-bold tracking-[-0.02em] text-[#17212b] sm:text-3xl">
                          What kind of website do you need?
                        </h3>
                        <p className="mt-2 text-sm text-[#6b5b49]">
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
                                className={`flex min-h-[112px] flex-col justify-between border p-5 text-left transition-all ${
                                  active
                                    ? "border-[#17212b] bg-[#dfd2be] shadow-[0_10px_24px_-16px_rgba(28,24,20,0.34)]"
                                    : "border-[#cbbba2] bg-[#e5d9c6]/60 hover:border-[#78634a] hover:bg-[#e1d4bf]"
                                }`}
                              >
                                <div className="flex w-full items-center justify-between gap-2">
                                  <span className="font-tech text-xl font-semibold text-[#17212b]">
                                    {type.label}
                                  </span>
                                  <span
                                    className={`flex h-5 w-5 shrink-0 items-center justify-center border ${
                                      active
                                        ? "border-[#17212b] bg-[#17212b] text-[#f1e9db]"
                                        : "border-[#948066] bg-[#ece2d1]"
                                    }`}
                                  >
                                    {active ? (
                                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                    ) : null}
                                  </span>
                                </div>
                                <p className="mt-3 text-xs leading-relaxed text-[#645544]">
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
                        <h3 className="font-tech text-2xl font-bold tracking-[-0.02em] text-[#17212b] sm:text-3xl">
                          How many pages do you expect?
                        </h3>
                        <p className="mt-2 text-sm text-[#6b5b49]">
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
                                className={`flex min-h-[108px] flex-col justify-between border p-5 text-left transition-all ${
                                  active
                                    ? "border-[#17212b] bg-[#dfd2be] shadow-[0_10px_24px_-16px_rgba(28,24,20,0.34)]"
                                    : "border-[#cbbba2] bg-[#e5d9c6]/60 hover:border-[#78634a] hover:bg-[#e1d4bf]"
                                }`}
                              >
                                <div className="flex w-full items-center justify-between gap-2">
                                  <span className="font-tech text-xl font-semibold text-[#17212b]">
                                    {opt.label}
                                  </span>
                                  <span
                                    className={`flex h-5 w-5 shrink-0 items-center justify-center border ${
                                      active
                                        ? "border-[#17212b] bg-[#17212b] text-[#f1e9db]"
                                        : "border-[#948066] bg-[#ece2d1]"
                                    }`}
                                  >
                                    {active ? (
                                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                    ) : null}
                                  </span>
                                </div>
                                <p className="mt-3 text-xs leading-relaxed text-[#645544]">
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
                        <h3 className="font-tech text-2xl font-bold tracking-[-0.02em] text-[#17212b] sm:text-3xl">
                          What design direction do you prefer?
                        </h3>
                        <p className="mt-2 text-sm text-[#6b5b49]">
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
                                className={`flex items-center justify-between gap-4 border p-5 text-left transition-all ${
                                  active
                                    ? "border-[#17212b] bg-[#dfd2be] shadow-[0_10px_24px_-16px_rgba(28,24,20,0.34)]"
                                    : "border-[#cbbba2] bg-[#e5d9c6]/60 hover:border-[#78634a] hover:bg-[#e1d4bf]"
                                }`}
                              >
                                <div>
                                  <p className="font-tech text-xl font-semibold text-[#17212b]">
                                    {opt.label}
                                  </p>
                                  <p className="mt-1 text-xs leading-relaxed text-[#645544]">
                                    {opt.description}
                                  </p>
                                </div>
                                <span
                                  className={`flex h-5 w-5 shrink-0 items-center justify-center border ${
                                    active
                                      ? "border-[#17212b] bg-[#17212b] text-[#f1e9db]"
                                      : "border-[#948066] bg-[#ece2d1]"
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
                        <h3 className="font-tech text-2xl font-bold tracking-[-0.02em] text-[#17212b] sm:text-3xl">
                          Select any features you need
                        </h3>
                        <p className="mt-2 text-sm text-[#6b5b49]">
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
                                className={`flex min-h-[92px] flex-col justify-between border p-4 text-left transition-all ${
                                  checked
                                    ? "border-[#17212b] bg-[#dfd2be] shadow-[0_10px_24px_-16px_rgba(28,24,20,0.34)]"
                                    : "border-[#cbbba2] bg-[#e5d9c6]/60 hover:border-[#78634a] hover:bg-[#e1d4bf]"
                                }`}
                              >
                                <div className="flex w-full items-start justify-between gap-3">
                                  <span className="font-semibold text-[#17212b]">
                                    {feature.label}
                                  </span>
                                  <span
                                    className={`flex h-5 w-5 shrink-0 items-center justify-center border ${
                                      checked
                                        ? "border-[#17212b] bg-[#17212b] text-[#f1e9db]"
                                        : "border-[#948066] bg-[#ece2d1]"
                                    }`}
                                  >
                                    {checked ? (
                                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                    ) : null}
                                  </span>
                                </div>
                                <span className="mt-2 text-xs leading-relaxed text-[#645544]">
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
                        <h3 className="font-tech text-2xl font-bold tracking-[-0.02em] text-[#17212b] sm:text-3xl">
                          Share your project details
                        </h3>
                        <p className="mt-2 text-sm text-[#6b5b49]">
                          Tell me about your goals so I can suggest the right
                          approach.
                        </p>

                        <div className="mt-6 space-y-5">
                          <div>
                            <label
                              htmlFor="quote-description"
                              className="block font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#17212b]"
                            >
                              Project Description{" "}
                              <span className="text-[#5c4934]">*</span>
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
                              className={`mt-2 w-full resize-none border-b bg-[#e5d9c6]/65 px-3 py-2.5 text-sm text-[#17212b] placeholder:text-[#685745] focus:outline-none ${
                                errors.description
                                  ? "border-[#6e573b]"
                                  : "border-[#a89275] focus:border-[#17212b]"
                              }`}
                            />
                            {errors.description ? (
                              <p
                                id="quote-description-error"
                                role="alert"
                                className="mt-1.5 font-mono text-[10px] font-bold text-[#17212b]"
                              >
                                {errors.description}
                              </p>
                            ) : null}
                          </div>

                          <div>
                            <label
                              htmlFor="quote-timeline"
                              className="block font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#17212b]"
                            >
                              Expected Timeline{" "}
                              <span className="text-[#5c4934]">*</span>
                            </label>
                            <select
                              id="quote-timeline"
                              value={details.timeline}
                              onChange={handleDetailChange("timeline")}
                              className="mt-2 w-full border-b border-[#a89275] bg-[#e5d9c6]/65 px-3 py-3 text-sm text-[#17212b] focus:border-[#17212b] focus:outline-none"
                            >
                              {TIMELINE_OPTIONS.map((option) => (
                                <option
                                  key={option}
                                  value={option}
                                  className="bg-[#ebe1d0] text-[#17212b]"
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
                                className="block font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#17212b]"
                              >
                                Name <span className="text-[#5c4934]">*</span>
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
                                className={`mt-2 w-full border-b bg-[#e5d9c6]/65 px-3 py-2.5 text-sm text-[#17212b] placeholder:text-[#685745] focus:outline-none ${
                                  errors.name
                                    ? "border-[#6e573b]"
                                    : "border-[#a89275] focus:border-[#17212b]"
                                }`}
                              />
                              {errors.name ? (
                                <p
                                  id="quote-name-error"
                                  role="alert"
                                  className="mt-1.5 font-mono text-[10px] font-bold text-[#17212b]"
                                >
                                  {errors.name}
                                </p>
                              ) : null}
                            </div>

                            <div>
                              <label
                                htmlFor="quote-email"
                                className="block font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#17212b]"
                              >
                                Email <span className="text-[#5c4934]">*</span>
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
                                className={`mt-2 w-full border-b bg-[#e5d9c6]/65 px-3 py-2.5 text-sm text-[#17212b] placeholder:text-[#685745] focus:outline-none ${
                                  errors.email
                                    ? "border-[#6e573b]"
                                    : "border-[#a89275] focus:border-[#17212b]"
                                }`}
                              />
                              {errors.email ? (
                                <p
                                  id="quote-email-error"
                                  role="alert"
                                  className="mt-1.5 font-mono text-[10px] font-bold text-[#17212b]"
                                >
                                  {errors.email}
                                </p>
                              ) : null}
                            </div>
                          </div>

                          <div>
                            <label
                              htmlFor="quote-phone"
                              className="block font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#17212b]"
                            >
                              Phone / WhatsApp{" "}
                              <span className="font-normal text-[#6b5b49]">
                                (Optional)
                              </span>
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
                              className={`mt-2 w-full border-b bg-[#e5d9c6]/65 px-3 py-2.5 text-sm text-[#17212b] placeholder:text-[#685745] focus:outline-none ${
                                errors.phone
                                  ? "border-[#6e573b]"
                                  : "border-[#a89275] focus:border-[#17212b]"
                              }`}
                            />
                            {errors.phone ? (
                              <p
                                id="quote-phone-error"
                                role="alert"
                                className="mt-1.5 font-mono text-[10px] font-bold text-[#17212b]"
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
                        <h3 className="font-tech text-2xl font-bold tracking-[-0.02em] text-[#17212b] sm:text-3xl">
                          Review your enquiry
                        </h3>
                        <p className="mt-2 text-sm text-[#6b5b49]">
                          Double-check your requirements before sending.
                        </p>

                        <dl className="mt-6 divide-y divide-[#dcccb4] border border-[#c7ad87] bg-[#f2e8d7]/80 px-5">
                          <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:justify-between">
                            <dt className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#6b5b49]">
                              Website Type
                            </dt>
                            <dd className="text-sm font-medium text-[#17212b]">
                              {selectedType.label}
                            </dd>
                          </div>
                          <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:justify-between">
                            <dt className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#6b5b49]">
                              Pages
                            </dt>
                            <dd className="text-sm font-medium text-[#17212b]">
                              {selectedPages.label}
                            </dd>
                          </div>
                          <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:justify-between">
                            <dt className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#6b5b49]">
                              Design
                            </dt>
                            <dd className="text-sm font-medium text-[#17212b]">
                              {selectedDesign.label}
                            </dd>
                          </div>
                          <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:justify-between sm:gap-4">
                            <dt className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#6b5b49]">
                              Features
                            </dt>
                            <dd className="text-sm font-medium text-[#17212b] sm:text-right">
                              {selectedFeatures.length > 0
                                ? selectedFeatures
                                    .map((f) => f.label)
                                    .join(", ")
                                : "None selected"}
                            </dd>
                          </div>
                          <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:justify-between">
                            <dt className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#6b5b49]">
                              Timeline
                            </dt>
                            <dd className="text-sm font-medium text-[#17212b]">
                              {details.timeline}
                            </dd>
                          </div>
                          <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:justify-between">
                            <dt className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#6b5b49]">
                              Contact
                            </dt>
                            <dd className="text-sm font-medium text-[#17212b] sm:text-right">
                              {details.name} · {details.email}
                              {details.phone.trim()
                                ? ` · ${details.phone.trim()}`
                                : ""}
                            </dd>
                          </div>
                          <div className="py-3.5">
                            <dt className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#6b5b49]">
                              Description
                            </dt>
                            <dd className="mt-1.5 text-sm leading-relaxed text-[#2d2720]">
                              {details.description}
                            </dd>
                          </div>
                        </dl>

                        {status === "error" && feedbackMessage ? (
                          <div
                            role="alert"
                            aria-live="polite"
                            className="mt-5 flex items-start gap-3 border border-[#a89274] bg-[#e0d4c0] p-4"
                          >
                            <AlertCircle
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#5c4934]"
                              aria-hidden="true"
                            />
                            <div className="space-y-1">
                              <p className="font-mono text-[11px] leading-relaxed text-[#17212b]">
                                {feedbackMessage}
                              </p>
                              <a
                                href={`mailto:${CONTACT.email}`}
                                className="inline-block font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#5c4934] underline underline-offset-4 hover:text-[#17212b]"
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
                  <div className="mt-8 flex flex-col-reverse gap-3 border-t border-[#d8c8b0] pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="button"
                      onClick={handleBack}
                      disabled={step === 1 || isSubmitting}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#17212b]/30 bg-transparent px-5 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#17212b] transition-colors hover:border-[#6e573b] hover:bg-[#dfd2be] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Back</span>
                    </button>

                    {step < STEPS.length ? (
                      <Magnetic>
                        <motion.button
                          whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
                          type="button"
                          onClick={handleContinue}
                          className="group inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 bg-[#17212b] px-7 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#f1e9db] shadow-[0_14px_30px_-14px_rgba(23,33,43,0.48)] transition-all duration-300 hover:bg-[#26201a] hover:shadow-[0_16px_32px_-12px_rgba(28,24,20,0.46)] hover:ring-1 hover:ring-[#c8b28e]/75 sm:w-auto"
                        >
                          <span>Continue</span>
                          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
                        </motion.button>
                      </Magnetic>
                    ) : (
                      <Magnetic>
                        <motion.button
                          whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
                          type="button"
                          onClick={handleSubmit}
                          disabled={isSubmitting}
                          className="group inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 bg-[#17212b] px-7 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#f1e9db] shadow-[0_14px_30px_-14px_rgba(23,33,43,0.48)] transition-all duration-300 hover:bg-[#26201a] hover:shadow-[0_16px_32px_-12px_rgba(28,24,20,0.46)] hover:ring-1 hover:ring-[#c8b28e]/75 disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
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
                              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
                            </>
                          )}
                        </motion.button>
                      </Magnetic>
                    )}
                  </div>
                </>
              )}
            </div>
          </motion.div>

          {/* Right: Warm Champagne-Ivory Project Summary Panel */}
          <motion.aside
            initial={shouldReduceMotion ? false : { opacity: 0, x: 16, y: 16 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.72, delay: 0.14, ease: EDITORIAL_EASE }}
            aria-label="Selected project requirements"
            className="lg:sticky lg:top-24 lg:col-span-4"
          >
            <div className="relative overflow-hidden border border-[#8b775d]/60 bg-[linear-gradient(165deg,#e4d8c4_0%,#d2c2aa_100%)] p-6 shadow-[0_24px_60px_-26px_rgba(28,24,20,0.3),inset_0_1px_0_rgba(236,227,211,0.68)] backdrop-blur-xl sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#8f7450] via-[#c8b28e] to-[#2e2720]"
              />

              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.26em] text-[#5c4934]">
                Your Project Summary
              </p>

              <p className="mt-3 font-tech text-[1.68rem] font-bold leading-[1.12] tracking-[-0.025em] text-[#17212b]">
                Tailored to your{" "}
                <span className="text-[#5a4630]">business &amp; budget.</span>
              </p>

              <p className="mt-3 text-xs leading-relaxed text-[#4f4234]">
                Have an idea in mind? Let&apos;s discuss your requirements and
                find the right solution for your business.
              </p>

              <div className="my-6 h-px bg-[#b29e82]" />

              <dl className="space-y-3 text-sm">
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#6b5b49]">
                    Type
                  </dt>
                  <dd className="text-right font-semibold text-[#17212b]">
                    {selectedType.label}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#6b5b49]">
                    Pages
                  </dt>
                  <dd className="text-right font-semibold text-[#17212b]">
                    {selectedPages.label}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#6b5b49]">
                    Design
                  </dt>
                  <dd className="text-right font-semibold text-[#17212b]">
                    {selectedDesign.label}
                  </dd>
                </div>
                <div className="border-t border-[#cbb391] pt-3">
                  <dt className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#6b5b49]">
                    Features
                  </dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {selectedFeatures.length > 0 ? (
                      selectedFeatures.map((feature) => (
                        <span
                          key={feature.id}
                          className="border border-[#9d876a] bg-[#ece2d1] px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-[#17212b]"
                        >
                          {feature.label}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-[#6b5b49]">
                        None selected yet
                      </span>
                    )}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-col gap-3 border-t border-[#b29e82] pt-6">
                <Magnetic className="w-full">
                  <motion.a
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
                    href="#contact"
                    className="group inline-flex min-h-[50px] w-full items-center justify-center gap-2 bg-[#17212b] px-5 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#f1e9db] shadow-[0_14px_30px_-14px_rgba(23,33,43,0.48)] transition-all duration-300 hover:bg-[#26201a] hover:shadow-[0_16px_32px_-12px_rgba(28,24,20,0.46)] hover:ring-1 hover:ring-[#c8b28e]/75"
                  >
                    <span>Send an Enquiry</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
                  </motion.a>
                </Magnetic>
                <motion.a
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
                  href={LAUNCH_OFFER.secondaryCtaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 border border-[#17212b]/30 bg-[#ece2d1]/85 px-5 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#17212b] transition-colors hover:border-[#6e573b] hover:bg-[#f2e9da]"
                >
                  <span>Message on Instagram</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </motion.a>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
