export type WebsiteTypeId =
  | "landing"
  | "business"
  | "portfolio"
  | "ecommerce";

export type PageCountId = "1" | "2-5" | "6-10" | "10+";

export type DesignId = "basic" | "premium" | "custom";

export type FeatureId =
  | "contact-form"
  | "whatsapp"
  | "payment-gateway"
  | "auth"
  | "admin-dashboard"
  | "blog-cms"
  | "seo"
  | "content-assistance";

export interface QuoteOption<T extends string> {
  id: T;
  label: string;
  description: string;
}

export interface QuoteSelection {
  websiteType: WebsiteTypeId;
  pageCount: PageCountId;
  design: DesignId;
  features: FeatureId[];
}

export interface QuoteDetails {
  description: string;
  timeline: string;
  name: string;
  email: string;
  phone: string;
}

export type QuoteDetailsErrors = Partial<Record<keyof QuoteDetails, string>>;

export const WEBSITE_TYPES: QuoteOption<WebsiteTypeId>[] = [
  {
    id: "landing",
    label: "Landing Page",
    description:
      "Focused single-purpose page for a product, service, or campaign.",
  },
  {
    id: "business",
    label: "Business Website",
    description:
      "Professional website presenting your services, brand, and enquiry flow.",
  },
  {
    id: "portfolio",
    label: "Portfolio Website",
    description:
      "Editorial personal or studio showcase built around selected work.",
  },
  {
    id: "ecommerce",
    label: "E-Commerce Website",
    description:
      "Online storefront with product browsing, details, and shopping bag.",
  },
];

export const PAGE_OPTIONS: QuoteOption<PageCountId>[] = [
  {
    id: "1",
    label: "1 page",
    description: "Single scrolling page with clear sections.",
  },
  {
    id: "2-5",
    label: "2–5 pages",
    description: "Ideal for focused businesses and portfolios.",
  },
  {
    id: "6-10",
    label: "6–10 pages",
    description: "Multi-page structure for detailed content or catalogs.",
  },
  {
    id: "10+",
    label: "10+ pages",
    description: "Larger scope — tailored after discussing your goals.",
  },
];

export const DESIGN_OPTIONS: QuoteOption<DesignId>[] = [
  {
    id: "basic",
    label: "Basic & Clean",
    description:
      "Straightforward layout, crisp readability, and responsive structure.",
  },
  {
    id: "premium",
    label: "Premium & Modern",
    description:
      "Refined visual hierarchy, polished spacing, and subtle motion.",
  },
  {
    id: "custom",
    label: "Custom Design",
    description:
      "Bespoke art direction, tailored sections, and unique brand expression.",
  },
];

export const FEATURE_OPTIONS: QuoteOption<FeatureId>[] = [
  {
    id: "contact-form",
    label: "Contact Form",
    description: "Validated enquiry form with email notification delivery.",
  },
  {
    id: "whatsapp",
    label: "WhatsApp Integration",
    description: "Direct click-to-chat WhatsApp button with prefilled message.",
  },
  {
    id: "payment-gateway",
    label: "Payment Gateway",
    description: "Online checkout integration for accepting payments.",
  },
  {
    id: "auth",
    label: "User Login / Signup",
    description: "Account authentication flows for returning users.",
  },
  {
    id: "admin-dashboard",
    label: "Admin Dashboard",
    description: "Internal panel for managing content, products, or enquiries.",
  },
  {
    id: "blog-cms",
    label: "Blog / CMS",
    description: "Structured publishing workflow for articles and updates.",
  },
  {
    id: "seo",
    label: "SEO Setup",
    description:
      "Meta tags, Open Graph previews, sitemap, and robots configuration.",
  },
  {
    id: "content-assistance",
    label: "Website Content Assistance",
    description: "Help structuring clear, concise copy for key sections.",
  },
];

export const TIMELINE_OPTIONS = [
  "Within 1–2 weeks",
  "Within 3–4 weeks",
  "1–2 months",
  "Flexible / Exploring options",
] as const;

export const DEFAULT_QUOTE_SELECTION: QuoteSelection = {
  websiteType: "business",
  pageCount: "2-5",
  design: "premium",
  features: ["contact-form"],
};

export const DEFAULT_QUOTE_DETAILS: QuoteDetails = {
  description: "",
  timeline: TIMELINE_OPTIONS[1],
  name: "",
  email: "",
  phone: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateQuoteDetails(
  details: QuoteDetails
): QuoteDetailsErrors {
  const errors: QuoteDetailsErrors = {};

  if (details.description.trim().length < 10) {
    errors.description =
      "Please share a short project description (at least 10 characters).";
  }

  if (!details.timeline.trim()) {
    errors.timeline = "Please select an expected timeline.";
  }

  if (details.name.trim().length < 2) {
    errors.name = "Please enter your name.";
  }

  if (!details.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_PATTERN.test(details.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  const phone = details.phone.trim();
  if (phone && !/^[+\d][\d\s\-()]{6,20}$/.test(phone)) {
    errors.phone = "Please enter a valid phone or WhatsApp number.";
  }

  return errors;
}
