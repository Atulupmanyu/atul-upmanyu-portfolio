import { afterEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import {
  calculateQuote,
  formatINR,
  validateQuoteDetails,
} from "@/lib/quote";
import { QuoteCalculator } from "@/components/QuoteCalculator";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("Quote pricing logic", () => {
  it("calculates base and page-based adjustments accurately", () => {
    // Landing Page, 2-5 pages included, basic design, no features
    expect(
      calculateQuote({
        websiteType: "landing",
        pageCount: "2-5",
        design: "basic",
        features: [],
      }).total
    ).toBe(3000);

    // Business Website, 2-5 pages (+2000), premium (+2000), contact form (+500)
    expect(
      calculateQuote({
        websiteType: "business",
        pageCount: "2-5",
        design: "premium",
        features: ["contact-form"],
      }).total
    ).toBe(10500);

    // Portfolio Website, 6-10 pages (+3000), custom (+4000), SEO (+1000)
    expect(
      calculateQuote({
        websiteType: "portfolio",
        pageCount: "6-10",
        design: "custom",
        features: ["seo"],
      }).total
    ).toBe(12000);

    // E-Commerce Website, 6-10 pages (+6000), premium (+2000), payment (+2500), admin (+3000)
    expect(
      calculateQuote({
        websiteType: "ecommerce",
        pageCount: "6-10",
        design: "premium",
        features: ["payment-gateway", "admin-dashboard"],
      }).total
    ).toBe(28500);
  });

  it("flags 10+ pages and Landing 6-10 pages as custom quote required", () => {
    const tenPlus = calculateQuote({
      websiteType: "business",
      pageCount: "10+",
      design: "basic",
      features: [],
    });
    expect(tenPlus.isCustomQuote).toBe(true);
    expect(tenPlus.total).toBeNull();

    const landingLarge = calculateQuote({
      websiteType: "landing",
      pageCount: "6-10",
      design: "basic",
      features: [],
    });
    expect(landingLarge.isCustomQuote).toBe(true);
    expect(landingLarge.total).toBeNull();
  });

  it("formats INR values correctly", () => {
    expect(formatINR(15000)).toBe("₹15,000");
    expect(formatINR(28500)).toBe("₹28,500");
  });

  it("validates required project details and optional phone format", () => {
    const invalid = validateQuoteDetails({
      description: "short",
      timeline: "",
      name: "",
      email: "nope",
      phone: "abc",
    });
    expect(invalid.description).toBeDefined();
    expect(invalid.timeline).toBeDefined();
    expect(invalid.name).toBeDefined();
    expect(invalid.email).toBeDefined();
    expect(invalid.phone).toBeDefined();

    const validWithoutPhone = validateQuoteDetails({
      description: "Modern online storefront for our apparel line.",
      timeline: "Within 3–4 weeks",
      name: "Aarav Sharma",
      email: "aarav@example.com",
      phone: "",
    });
    expect(Object.keys(validWithoutPhone)).toHaveLength(0);
  });
});

describe("QuoteCalculator interactive flow & Formspree", () => {
  it("walks through steps, preserves selections, prevents duplicates, and submits to Formspree", async () => {
    let resolveFetch!: (value: Response) => void;
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockReturnValue(
      new Promise<Response>((resolve) => {
        resolveFetch = resolve;
      })
    );

    render(<QuoteCalculator formspreeFormId="xpprkajv" />);

    // Step 1: Select E-Commerce Website (15,000 base)
    fireEvent.click(screen.getByRole("radio", { name: /E-Commerce Website/i }));
    fireEvent.click(screen.getByRole("button", { name: /Continue/i }));

    // Step 2: Select 6–10 pages (+6,000)
    fireEvent.click(screen.getByRole("radio", { name: /6–10 pages/i }));
    fireEvent.click(screen.getByRole("button", { name: /Continue/i }));

    // Step 3: Select Custom Design (+4,000)
    fireEvent.click(screen.getByRole("radio", { name: /Custom Design/i }));
    fireEvent.click(screen.getByRole("button", { name: /Continue/i }));

    // Step 4: Toggle Payment Gateway (+2,500)
    fireEvent.click(screen.getByRole("checkbox", { name: /Payment Gateway/i }));
    fireEvent.click(screen.getByRole("button", { name: /Continue/i }));

    // Step 5: Check validation blocks empty Continue
    fireEvent.click(screen.getByRole("button", { name: /Continue/i }));
    expect(
      screen.getByText(/short project description/i)
    ).toBeInTheDocument();

    // Fill details
    fireEvent.change(screen.getByLabelText(/Project Description/i), {
      target: {
        value: "We need a sleek e-commerce storefront with online checkout.",
      },
    });
    fireEvent.change(screen.getByLabelText(/^Name/i), {
      target: { value: "Vikram Joshi" },
    });
    fireEvent.change(screen.getByLabelText(/^Email/i), {
      target: { value: "vikram@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/Phone \/ WhatsApp/i), {
      target: { value: "+91 9876543210" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Continue/i }));

    // Step 6: Review & Submit
    expect(
      screen.getByRole("heading", { name: /Review your quote request/i })
    ).toBeInTheDocument();
    const submitButton = screen.getByRole("button", {
      name: /Submit Quote Request/i,
    });
    fireEvent.click(submitButton);
    fireEvent.click(submitButton); // Duplicate click prevented

    expect(fetchSpy).toHaveBeenCalledTimes(1);
    expect(fetchSpy).toHaveBeenCalledWith(
      "https://formspree.io/f/xpprkajv",
      expect.objectContaining({ method: "POST" })
    );
    const body = JSON.parse(
      (fetchSpy.mock.calls[0][1]?.body as string) ?? "{}"
    );
    expect(body).toMatchObject({
      formType: "Website Quote Request",
      websiteType: "E-Commerce Website",
      pageCount: "6–10 pages",
      designPreference: "Custom Design",
      name: "Vikram Joshi",
      email: "vikram@example.com",
      phone: "+91 9876543210",
    });
    expect(body.estimatedPrice).toContain("₹28,000");

    resolveFetch(
      new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      })
    );

    await waitFor(() => {
      expect(screen.getByRole("status")).toHaveTextContent(
        /Quote Request Sent/i
      );
    });
  });

  it("shows 'Let's Discuss Your Project' when 10+ pages is selected", () => {
    render(<QuoteCalculator formspreeFormId="xpprkajv" />);
    fireEvent.click(screen.getByRole("button", { name: /Continue/i }));
    fireEvent.click(screen.getByRole("radio", { name: /10\+ pages/i }));
    expect(
      screen.getByText("Let's Discuss Your Project")
    ).toBeInTheDocument();
  });

  it("supports Start Over resetting back to step 1", () => {
    render(<QuoteCalculator formspreeFormId="xpprkajv" />);
    fireEvent.click(screen.getByRole("button", { name: /Continue/i }));
    expect(screen.getByText(/Step 02 of 06/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Start Over/i }));
    expect(screen.getByText(/Step 01 of 06/i)).toBeInTheDocument();
  });

  it("displays personal consultation copy, no-commitment note, and Discuss My Project CTA", () => {
    render(<QuoteCalculator formspreeFormId="xpprkajv" />);
    expect(
      screen.getByText(/This is an initial estimate based on your selected requirements\./i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Have a different idea or custom requirement\? No problem!/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/before making any commitment/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Discuss My Project/i })
    ).toHaveAttribute("href", "#contact");
  });
});
