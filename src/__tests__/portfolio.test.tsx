import { afterEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import type { ImgHTMLAttributes } from "react";
import {
  CONTACT,
  FEATURED_PROJECT,
  LAUNCH_OFFER,
  NAV_LINKS,
  PROFILE,
  SERVICES,
} from "@/data/portfolio";
import { getFormspreeEndpoint, validateEnquiry } from "@/lib/formspree";
import { getSiteUrl } from "@/lib/site";
import HomePage from "@/app/page";
import { Hero } from "@/components/Hero";
import { LaunchOffer } from "@/components/LaunchOffer";
import { Projects } from "@/components/Projects";
import { Services } from "@/components/Services";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

vi.mock("next/image", () => ({
  default: (
    props: ImgHTMLAttributes<HTMLImageElement> & {
      fill?: boolean;
      priority?: boolean;
      preload?: boolean;
      fetchPriority?: string;
    }
  ) => {
    const rest = { ...props };
    delete rest.fill;
    delete rest.priority;
    delete rest.preload;
    delete rest.fetchPriority;
    // eslint-disable-next-line @next/next/no-img-element
    return <img {...rest} alt={props.alt ?? ""} />;
  },
}));

afterEach(() => {
  vi.restoreAllMocks();
});

describe("Streamlined portfolio structure & data", () => {
  it("contains only the 4 concise main navigation links", () => {
    expect(NAV_LINKS.map((l) => l.label)).toEqual([
      "Home",
      "Project",
      "Services",
      "Contact",
    ]);
  });

  it("places Special Launch Offer between Hero and Featured Project", () => {
    const { container } = render(<HomePage />);
    const sectionIds = Array.from(
      container.querySelectorAll("main section[id]")
    ).map((section) => section.id);
    expect(sectionIds).toEqual([
      "home",
      "launch-offer",
      "project",
      "services",
      "quote",
      "contact",
    ]);
  });

  it("renders Special Offer copy, CTAs, and zero monetary pricing", () => {
    const { container } = render(<LaunchOffer />);
    expect(screen.getByText(/Special Offer Available/i)).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: /Get a Premium Website at an Attractive Price\./i,
      })
    ).toBeInTheDocument();
    expect(screen.getByText(LAUNCH_OFFER.description)).toBeInTheDocument();
    expect(screen.getByText(LAUNCH_OFFER.supportingLine)).toBeInTheDocument();
    for (const item of LAUNCH_OFFER.highlights) {
      expect(screen.getByText(item)).toBeInTheDocument();
    }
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
    expect(container.textContent).not.toMatch(/[₹$€£]|\d+%/);
  });

  it("keeps KLOTHÉ KÜHL live URL and technologies accurate", () => {
    expect(FEATURED_PROJECT.title).toBe("KLOTHÉ KÜHL");
    expect(FEATURED_PROJECT.liveUrl).toBe(
      "https://klothe-kuhl-store.vercel.app/"
    );
    expect(FEATURED_PROJECT.technologies.length).toBeGreaterThan(0);
  });

  it("includes only the 3 concise services", () => {
    expect(SERVICES.map((s) => s.title)).toEqual([
      "Business Website Development",
      "E-Commerce Websites",
      "Landing Page Development",
    ]);
  });

  it("configures exact recipient email and all 3 social links", () => {
    expect(CONTACT.email).toBe("atulupmanyu478@gmail.com");
    expect(CONTACT.socials).toEqual([
      expect.objectContaining({
        id: "github",
        href: "https://github.com/Atulupmanyu",
      }),
      expect.objectContaining({
        id: "linkedin",
        href: "https://www.linkedin.com/in/atul-upmanyu-253223379/",
      }),
      expect.objectContaining({
        id: "instagram",
        href: "https://www.instagram.com/aurer_developer/",
      }),
    ]);
  });
});

describe("Rendered sections", () => {
  it("renders compact Hero headline, intro, and both CTAs", () => {
    render(<Hero />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /I Build Modern Websites That Help Businesses Grow\./i
    );
    expect(screen.getByText(PROFILE.heroIntro)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /View My Project/i })
    ).toHaveAttribute("href", "#project");
    expect(
      screen.getByRole("link", { name: /Let's Work Together/i })
    ).toHaveAttribute("href", "#contact");
  });

  it("renders KLOTHÉ KÜHL with prominent live link and technologies", () => {
    render(<Projects />);
    const link = screen.getByRole("link", { name: /^View Live Website$/i });
    expect(link).toHaveAttribute("href", "https://klothe-kuhl-store.vercel.app/");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
    for (const tech of FEATURED_PROJECT.technologies) {
      expect(screen.getByText(tech)).toBeInTheDocument();
    }
  });

  it("renders all 3 services and clear contact CTA", () => {
    render(<Services />);
    for (const service of SERVICES) {
      expect(screen.getByText(service.title)).toBeInTheDocument();
    }
    expect(
      screen.getByRole("link", { name: /Have a project\? Let's talk\./i })
    ).toHaveAttribute("href", "#contact");
  });
});

describe("Formspree helper & Contact section", () => {
  it("validates Formspree IDs and enquiry fields", () => {
    expect(getFormspreeEndpoint("xpprkajv")).toBe(
      "https://formspree.io/f/xpprkajv"
    );
    expect(getFormspreeEndpoint("")).toBeNull();
    expect(getFormspreeEndpoint("https://evil.com/x")).toBeNull();

    expect(getSiteUrl("https://atulupmanyu.vercel.app/")).toBe(
      "https://atulupmanyu.vercel.app"
    );
    expect(getSiteUrl("http://localhost:3000")).toBeNull();
    expect(getSiteUrl("http://127.0.0.1:3000")).toBeNull();
    expect(getSiteUrl("")).toBeNull();
    expect(getSiteUrl(undefined)).toBeNull();

    const invalid = validateEnquiry({
      name: "",
      email: "bad",
      subject: "Hi",
      message: "Short",
    });
    expect(invalid.name).toBeDefined();
    expect(invalid.email).toBeDefined();
    expect(invalid.subject).toBeDefined();
    expect(invalid.message).toBeDefined();
  });

  it("renders all 3 live social links safely in both Contact and Footer", () => {
    render(
      <>
        <Contact formspreeFormId="xpprkajv" />
        <Footer />
      </>
    );

    expect(
      screen.getByRole("heading", { name: /Have a Project in Mind\?/i })
    ).toBeInTheDocument();

    const expectedSocials = [
      { label: /GitHub/i, href: "https://github.com/Atulupmanyu" },
      {
        label: /LinkedIn/i,
        href: "https://www.linkedin.com/in/atul-upmanyu-253223379/",
      },
      {
        label: /Instagram/i,
        href: "https://www.instagram.com/aurer_developer/",
      },
    ];
    for (const social of expectedSocials) {
      const links = screen.getAllByRole("link", { name: social.label });
      expect(links).toHaveLength(2);
      for (const link of links) {
        expect(link).toHaveAttribute("href", social.href);
        expect(link).toHaveAttribute("target", "_blank");
        expect(link).toHaveAttribute("rel", "noopener noreferrer");
      }
    }
  });

  it("shows missing Formspree notice without calling fetch", () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    render(<Contact formspreeFormId="" />);

    fireEvent.change(screen.getByLabelText(/^Name/i), {
      target: { value: "Rohan Verma" },
    });
    fireEvent.change(screen.getByLabelText(/^Email/i), {
      target: { value: "rohan@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/^Subject/i), {
      target: { value: "Website enquiry" },
    });
    fireEvent.change(screen.getByLabelText(/^Message/i), {
      target: { value: "Looking for a modern business website." },
    });

    fireEvent.click(screen.getByRole("button", { name: /Send Enquiry/i }));
    expect(screen.getByRole("alert")).toHaveTextContent(/not configured yet/i);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("submits to Formspree, prevents duplicates, and displays success state", async () => {
    let resolveFetch!: (value: Response) => void;
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockReturnValue(
      new Promise<Response>((resolve) => {
        resolveFetch = resolve;
      })
    );

    render(<Contact formspreeFormId="xpprkajv" />);

    fireEvent.change(screen.getByLabelText(/^Name/i), {
      target: { value: "Ananya Singh" },
    });
    fireEvent.change(screen.getByLabelText(/^Email/i), {
      target: { value: "ananya@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/^Subject/i), {
      target: { value: "E-Commerce Website" },
    });
    fireEvent.change(screen.getByLabelText(/^Message/i), {
      target: { value: "Interested in an editorial online storefront." },
    });

    const submitButton = screen.getByRole("button", { name: /Send Enquiry/i });
    fireEvent.click(submitButton);
    fireEvent.click(submitButton);

    expect(fetchSpy).toHaveBeenCalledTimes(1);
    expect(fetchSpy).toHaveBeenCalledWith(
      "https://formspree.io/f/xpprkajv",
      expect.objectContaining({ method: "POST" })
    );
    expect(submitButton).toBeDisabled();

    resolveFetch(
      new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      })
    );

    await waitFor(() => {
      expect(screen.getByRole("status")).toHaveTextContent(/Message Sent/i);
    });
  });

  it("shows error state when Formspree fails", async () => {
    vi.spyOn(globalThis, "fetch").mockRejectedValue(new Error("Offline"));

    render(<Contact formspreeFormId="xpprkajv" />);

    fireEvent.change(screen.getByLabelText(/^Name/i), {
      target: { value: "Meera Nair" },
    });
    fireEvent.change(screen.getByLabelText(/^Email/i), {
      target: { value: "meera@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/^Subject/i), {
      target: { value: "Landing page" },
    });
    fireEvent.change(screen.getByLabelText(/^Message/i), {
      target: { value: "Checking availability for a new landing page." },
    });

    fireEvent.click(screen.getByRole("button", { name: /Send Enquiry/i }));

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent(/network error/i);
    });
  });
});
