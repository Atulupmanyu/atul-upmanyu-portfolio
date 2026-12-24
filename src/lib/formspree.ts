export interface EnquiryFields {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type EnquiryErrors = Partial<Record<keyof EnquiryFields, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FORMSPREE_ID_PATTERN = /^[a-zA-Z0-9]{6,24}$/;

/**
 * Resolves a safe Formspree submission URL from a public Form ID.
 * Returns null when unconfigured or malformed so we never hit a broken endpoint.
 */
export function getFormspreeEndpoint(
  rawId: string | undefined = process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID
): string | null {
  const id = rawId?.trim() ?? "";
  if (!FORMSPREE_ID_PATTERN.test(id)) {
    return null;
  }
  return `https://formspree.io/f/${id}`;
}

export function validateEnquiry(fields: EnquiryFields): EnquiryErrors {
  const errors: EnquiryErrors = {};

  const name = fields.name.trim();
  const email = fields.email.trim();
  const subject = fields.subject.trim();
  const message = fields.message.trim();

  if (!name) {
    errors.name = "Please enter your name.";
  } else if (name.length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }

  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!subject) {
    errors.subject = "Please enter a subject.";
  } else if (subject.length < 3) {
    errors.subject = "Subject must be at least 3 characters.";
  }

  if (!message) {
    errors.message = "Please enter a message.";
  } else if (message.length < 10) {
    errors.message = "Message must be at least 10 characters.";
  }

  return errors;
}
