export interface ProfileData {
  name: string;
  monogram: string;
  role: string;
  eyebrow: string;
  heroIntro: string;
}

export interface LaunchOfferData {
  eyebrow: string;
  availabilityLabel: string;
  headline: string;
  headlineAccent: string;
  description: string;
  supportingLine: string;
  highlights: string[];
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  liveUrl: string;
  imageSrc: string;
  imageAlt: string;
}

export interface ServiceItem {
  index: string;
  title: string;
  description: string;
  icon: "globe" | "bag" | "layout";
}

export interface SocialLink {
  id: "github" | "linkedin" | "instagram";
  label: string;
  handle: string;
  href: string;
}

export interface ContactData {
  email: string;
  heading: string;
  headingAccent: string;
  description: string;
  socials: SocialLink[];
}

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Project", href: "#project" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
] as const;

export const PROFILE: ProfileData = {
  name: "Atul Upmanyu",
  monogram: "AU",
  role: "Web Developer",
  eyebrow: "Web Developer · CSE Student at JIIT",
  heroIntro:
    "I'm Atul, a web developer and CSE student at JIIT, building clean, modern and responsive digital experiences.",
};

export const LAUNCH_OFFER: LaunchOfferData = {
  eyebrow: "Special Launch Offer",
  availabilityLabel: "Special Offer Available",
  headline: "Get a Premium Website at an",
  headlineAccent: "Attractive Price.",
  description:
    "Special offers are available for new website projects. Get a beautiful, modern website for your business at a price that fits your requirements and budget.",
  supportingLine:
    "Have an idea in mind? Let's discuss your requirements and find the right solution for your business.",
  highlights: ["Business Websites", "Landing Pages", "E-Commerce Websites"],
  primaryCtaLabel: "Send an Enquiry",
  primaryCtaHref: "#contact",
  secondaryCtaLabel: "Message on Instagram",
  secondaryCtaHref: "https://www.instagram.com/aurer_developer/",
};

export const FEATURED_PROJECT: ProjectItem = {
  id: "klothe-kuhl",
  index: "01",
  title: "KLOTHÉ KÜHL",
  category: "Premium Fashion E-Commerce Demo",
  description:
    "An editorial fashion storefront demo featuring product discovery, detailed product views, shopping bag, checkout flow, and responsive design across desktop and mobile.",
  technologies: ["Next.js", "React", "Tailwind CSS", "Responsive Design"],
  liveUrl: "https://klothe-kuhl-store.vercel.app/",
  imageSrc: "/images/klothe-kuhl-preview.jpg",
  imageAlt:
    "KLOTHÉ KÜHL premium fashion e-commerce storefront preview featuring minimalist tailored garments",
};

export const SERVICES: ServiceItem[] = [
  {
    index: "01",
    title: "Business Website Development",
    description:
      "Clean, modern websites structured to present your business clearly and make it easy for clients to reach out.",
    icon: "globe",
  },
  {
    index: "02",
    title: "E-Commerce Websites",
    description:
      "Minimal online storefronts built for smooth product browsing, clear details, and effortless mobile shopping.",
    icon: "bag",
  },
  {
    index: "03",
    title: "Landing Page Development",
    description:
      "Focused single-page websites designed around clear messaging, strong visual hierarchy, and direct enquiries.",
    icon: "layout",
  },
];

/**
 * Contact & Social Configuration
 * ------------------------------
 * Formspree Form ID is read from NEXT_PUBLIC_FORMSPREE_FORM_ID in .env.local.
 * Never hardcode private API keys or secrets here.
 */
export const CONTACT: ContactData = {
  email: "atulupmanyu478@gmail.com",
  heading: "Have a Project",
  headingAccent: "in Mind?",
  description:
    "Looking for a clean, modern website for your business or brand? Share a few details and I'll get back to you.",
  socials: [
    {
      id: "github",
      label: "GitHub",
      handle: "@Atulupmanyu",
      href: "https://github.com/Atulupmanyu",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "in/atul-upmanyu-253223379",
      href: "https://www.linkedin.com/in/atul-upmanyu-253223379/",
    },
    {
      id: "instagram",
      label: "Instagram",
      handle: "@aurer_developer",
      href: "https://www.instagram.com/aurer_developer/",
    },
  ],
};
