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

export interface FeatureOption extends QuoteOption<FeatureId> {
  price: number;
  isComplex?: boolean;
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

export interface BreakdownItem {
  label: string;
  amount: number | null; // null indicates "Included" or "Custom"
  note?: string;
}

export interface QuoteCalculation {
  isCustomQuote: boolean;
  customQuoteReason: string | null;
  requiresDiscussionNotice: boolean;
  basePrice: number;
  pageAdjustment: number | null; // null means custom quote required
  designAdjustment: number;
  featuresTotal: number;
  total: number | null;
  lineItems: BreakdownItem[];
}

export const WEBSITE_TYPES: (QuoteOption<WebsiteTypeId> & {
  basePrice: number;
})[] = [
  {
    id: "landing",
    label: "Landing Page",
    description: "Focused single-purpose page for a product, service, or campaign.",
    basePrice: 3000,
  },
  {
    id: "business",
    label: "Business Website",
    description: "Professional website presenting your services, brand, and enquiry flow.",
    basePrice: 6000,
  },
  {
    id: "portfolio",
    label: "Portfolio Website",
    description: "Editorial personal or studio showcase built around selected work.",
    basePrice: 4000,
  },
  {
    id: "ecommerce",
    label: "E-Commerce Website",
    description: "Online storefront with product browsing, details, and shopping bag.",
    basePrice: 15000,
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

export const DESIGN_OPTIONS: (QuoteOption<DesignId> & { price: number })[] = [
  {
    id: "basic",
    label: "Basic & Clean",
    description: "Straightforward layout, crisp readability, and responsive structure.",
    price: 0,
  },
  {
    id: "premium",
    label: "Premium & Modern",
    description: "Refined visual hierarchy, polished spacing, and subtle motion.",
    price: 2000,
  },
  {
    id: "custom",
    label: "Custom Design",
    description: "Bespoke art direction, tailored sections, and unique brand expression.",
    price: 4000,
  },
];

export const FEATURE_OPTIONS: FeatureOption[] = [
  {
    id: "contact-form",
    label: "Contact Form",
    description: "Validated enquiry form with email notification delivery.",
    price: 500,
  },
  {
    id: "whatsapp",
    label: "WhatsApp Integration",
    description: "Direct click-to-chat WhatsApp button with prefilled message.",
    price: 500,
  },
  {
    id: "payment-gateway",
    label: "Payment Gateway",
    description: "Online checkout integration for accepting payments.",
    price: 2500,
    isComplex: true,
  },
  {
    id: "auth",
    label: "User Login / Signup",
    description: "Account authentication flows for returning users.",
    price: 2000,
    isComplex: true,
  },
  {
    id: "admin-dashboard",
    label: "Admin Dashboard",
    description: "Internal panel for managing content, products, or enquiries.",
    price: 3000,
    isComplex: true,
  },
  {
    id: "blog-cms",
    label: "Blog / CMS",
    description: "Structured publishing workflow for articles and updates.",
    price: 2000,
  },
  {
    id: "seo",
    label: "SEO Setup",
    description: "Meta tags, Open Graph previews, sitemap, and robots configuration.",
    price: 1000,
  },
  {
    id: "content-assistance",
    label: "Website Content Assistance",
    description: "Help structuring clear, concise copy for key sections.",
    price: 1000,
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

const INR_FORMATTER = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function formatINR(amount: number): string {
  return INR_FORMATTER.format(amount);
}

/**
 * Computes transparent starting page adjustments strictly from requested pricing rules.
 * Returns null when a custom quote is required instead of inventing a price.
 */
function getPageAdjustment(
  websiteType: WebsiteTypeId,
  pageCount: PageCountId
): { amount: number | null; note?: string; reason?: string } {
  if (pageCount === "10+") {
    return {
      amount: null,
      note: "Custom",
      reason: "10+ pages require a tailored scope and custom quote.",
    };
  }

  if (pageCount === "1") {
    return { amount: 0, note: "Included" };
  }

  if (pageCount === "2-5") {
    if (websiteType === "landing" || websiteType === "portfolio") {
      return { amount: 0, note: "Included" };
    }
    if (websiteType === "business") {
      return { amount: 2000 };
    }
    return { amount: 3000 }; // ecommerce
  }

  // pageCount === "6-10"
  if (websiteType === "business") {
    return { amount: 4000 };
  }
  if (websiteType === "ecommerce") {
    return { amount: 6000 };
  }
  if (websiteType === "portfolio") {
    return { amount: 3000 };
  }

  // Landing Page with 6–10 pages was not given a fixed add-on; avoid inventing a number.
  return {
    amount: null,
    note: "Custom",
    reason:
      "A 6–10 page scope for a Landing Page is best scoped with a custom quote.",
  };
}

export function calculateQuote(selection: QuoteSelection): QuoteCalculation {
  const typeOption =
    WEBSITE_TYPES.find((t) => t.id === selection.websiteType) ??
    WEBSITE_TYPES[1];
  const pageOption =
    PAGE_OPTIONS.find((p) => p.id === selection.pageCount) ?? PAGE_OPTIONS[0];
  const designOption =
    DESIGN_OPTIONS.find((d) => d.id === selection.design) ?? DESIGN_OPTIONS[0];
  const selectedFeatures = FEATURE_OPTIONS.filter((f) =>
    selection.features.includes(f.id)
  );

  const pageAdj = getPageAdjustment(selection.websiteType, selection.pageCount);
  const featuresTotal = selectedFeatures.reduce(
    (sum, feature) => sum + feature.price,
    0
  );
  const hasComplexFeature = selectedFeatures.some((f) => f.isComplex);
  const isCustomQuote = pageAdj.amount === null;
  const total = isCustomQuote
    ? null
    : typeOption.basePrice +
      (pageAdj.amount ?? 0) +
      designOption.price +
      featuresTotal;

  const lineItems: BreakdownItem[] = [
    {
      label: `${typeOption.label} (Base)`,
      amount: typeOption.basePrice,
    },
    {
      label: `Pages: ${pageOption.label}`,
      amount: pageAdj.amount,
      note: pageAdj.note,
    },
    {
      label: `Design: ${designOption.label}`,
      amount: designOption.price,
      note: designOption.price === 0 ? "Included" : undefined,
    },
    ...selectedFeatures.map((feature) => ({
      label: feature.label,
      amount: feature.price,
    })),
  ];

  return {
    isCustomQuote,
    customQuoteReason: pageAdj.reason ?? null,
    requiresDiscussionNotice:
      isCustomQuote || hasComplexFeature || selection.design === "custom",
    basePrice: typeOption.basePrice,
    pageAdjustment: pageAdj.amount,
    designAdjustment: designOption.price,
    featuresTotal,
    total,
    lineItems,
  };
}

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

export function formatBreakdownText(calculation: QuoteCalculation): string {
  return calculation.lineItems
    .map((item) => {
      if (item.amount === null) return `- ${item.label}: Custom Quote Required`;
      if (item.amount === 0) return `- ${item.label}: Included (₹0)`;
      return `- ${item.label}: ${formatINR(item.amount)}`;
    })
    .join("\n");
}
