import { sanitizeText, stripHeaderInjection } from "./sanitize";
import { isValidEmail } from "./email";

export interface ContactFormInput {
  name: string;
  email: string;
  phone: string | null;
  business: string | null;
  message: string;
}

export interface ContactValidationResult {
  ok: true;
  data: ContactFormInput;
}

export interface ContactValidationError {
  ok: false;
  error: string;
  status: number;
}

export type ContactValidation = ContactValidationResult | ContactValidationError;

const MAX_MESSAGE_LENGTH = 4000;

export function validateContactBody(body: unknown): ContactValidation {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "Invalid request body", status: 400 };
  }

  const raw = body as Record<string, unknown>;

  const name = sanitizeText(String(raw.name ?? ""), 120);
  const email = stripHeaderInjection(String(raw.email ?? "")).toLowerCase();
  const message = sanitizeText(String(raw.message ?? ""), MAX_MESSAGE_LENGTH);
  const phoneRaw = raw.phone != null ? sanitizeText(String(raw.phone), 40) : "";
  const businessRaw = raw.business != null ? sanitizeText(String(raw.business), 120) : "";

  if (!name || name.length < 2) {
    return { ok: false, error: "Please enter your full name (at least 2 characters).", status: 400 };
  }
  if (/[\r\n<>"]/.test(name)) {
    return { ok: false, error: "Name contains invalid characters.", status: 400 };
  }
  if (!email || !isValidEmail(email)) {
    return { ok: false, error: "Please enter a valid email address.", status: 400 };
  }
  if (!message || message.length < 5) {
    return { ok: false, error: "Please enter a message (at least 5 characters).", status: 400 };
  }

  return {
    ok: true,
    data: {
      name,
      email,
      phone: phoneRaw || null,
      business: businessRaw || null,
      message,
    },
  };
}
