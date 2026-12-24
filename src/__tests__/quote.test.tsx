import { afterEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { validateQuoteDetails } from "@/lib/quote";
import { QuoteCalculator } from "@/components/QuoteCalculator";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("Project enquiry validation", () => {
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

describe("Project Enquiry Builder (no public pricing)", () => {
  it("displays zero currency amounts or numeric price breakdowns", () => {
    const { container } = render(<QuoteCalculator formspreeFormId="xpprkajv" />);
    expect(container.textContent).not.toMatch(/[₹$€£]|\d+%/);
    expect(
      screen.getByRole("link", { name: /Send an Enquiry/i })
    ).toHaveAttribute("href", "#contact");
    const igLink = screen.getByRole("link", { name: /Message on Instagram/i });
    expect(igLink).toHaveAttribute(
      "href",
      "https://www.instagram.com/aurer_developer/"
    );
    expect(igLink).toHaveAttribute("target", "_blank");
    expect(igLink).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("walks through steps, preserves selections, prevents duplicates, and submits to Formspree without pricing fields", async () => {
    let resolveFetch!: (value: Response) => void;
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockReturnValue(
      new Promise<Response>((resolve) => {
        resolveFetch = resolve;
      })
    );

    render(<QuoteCalculator formspreeFormId="xpprkajv" />);

    // Step 1: Select E-Commerce Website
    fireEvent.click(screen.getByRole("radio", { name: /E-Commerce Website/i }));
    fireEvent.click(screen.getByRole("button", { name: /Continue/i }));

    // Step 2: Select 6–10 pages
    fireEvent.click(screen.getByRole("radio", { name: /6–10 pages/i }));
    fireEvent.click(screen.getByRole("button", { name: /Continue/i }));

    // Step 3: Select Custom Design
    fireEvent.click(screen.getByRole("radio", { name: /Custom Design/i }));
    fireEvent.click(screen.getByRole("button", { name: /Continue/i }));

    // Step 4: Toggle Payment Gateway
    fireEvent.click(screen.getByRole("checkbox", { name: /Payment Gateway/i }));
    fireEvent.click(screen.getByRole("button", { name: /Continue/i }));

    // Step 5: Validation blocks empty Continue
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
      screen.getByRole("heading", { name: /Review your enquiry/i })
    ).toBeInTheDocument();
    const submitButton = screen.getByRole("button", {
      name: /Submit Project Enquiry/i,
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
      formType: "Website Project Enquiry",
      websiteType: "E-Commerce Website",
      pageCount: "6–10 pages",
      designPreference: "Custom Design",
      name: "Vikram Joshi",
      email: "vikram@example.com",
      phone: "+91 9876543210",
    });
    expect(body.estimatedPrice).toBeUndefined();
    expect(body.priceBreakdown).toBeUndefined();

    resolveFetch(
      new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      })
    );

    await waitFor(() => {
      expect(screen.getByRole("status")).toHaveTextContent(/Enquiry Sent/i);
    });
  });

  it("supports Start Over resetting back to step 1", () => {
    render(<QuoteCalculator formspreeFormId="xpprkajv" />);
    fireEvent.click(screen.getByRole("button", { name: /Continue/i }));
    expect(screen.getByText(/Step 02 of 06/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Start Over/i }));
    expect(screen.getByText(/Step 01 of 06/i)).toBeInTheDocument();
  });

  it("shows error message if Formspree endpoint is missing", () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    render(<QuoteCalculator formspreeFormId="" />);

    fireEvent.click(screen.getByRole("button", { name: /05 Details/i }));
    fireEvent.change(screen.getByLabelText(/Project Description/i), {
      target: { value: "Modern business website with contact enquiry form." },
    });
    fireEvent.change(screen.getByLabelText(/^Name/i), {
      target: { value: "Riya Kapoor" },
    });
    fireEvent.change(screen.getByLabelText(/^Email/i), {
      target: { value: "riya@example.com" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Continue/i }));
    fireEvent.click(
      screen.getByRole("button", { name: /Submit Project Enquiry/i })
    );

    expect(screen.getByRole("alert")).toHaveTextContent(/not configured yet/i);
    expect(fetchSpy).not.toHaveBeenCalled();
  });
});
