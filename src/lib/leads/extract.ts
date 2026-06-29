import { detectIndustry } from "@/lib/solutions/recommender";
import type { QualificationState } from "./types";

const EMAIL_RE = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;
const PHONE_RE = /(\+?\d{1,3}[\s-]?)?(\(?\d{2,4}\)?[\s-]?)?\d{3}[\s-]?\d{3,4}/;

const BUDGET_PATTERNS: Array<{ pattern: RegExp; value: string }> = [
  { pattern: /under ?\$?1,?000|less than ?1k/i, value: "under_1k" },
  { pattern: /1[, ]?000\s?-?\s?5[, ]?000|1k\s?-?\s?5k/i, value: "1k_5k" },
  { pattern: /5[, ]?000\s?-?\s?15[, ]?000|5k\s?-?\s?15k/i, value: "5k_15k" },
  { pattern: /15[, ]?000\s?-?\s?50[, ]?000|15k\s?-?\s?50k/i, value: "15k_50k" },
  { pattern: /(over|above|more than)\s?\$?50,?000/i, value: "50k_plus" },
];

const TIMELINE_PATTERNS: Array<{ pattern: RegExp; value: string }> = [
  { pattern: /asap|immediately|urgent|right away|this week/i, value: "urgent" },
  { pattern: /1\s?-?\s?3\s?month|next\s?month|q[12]/i, value: "1_3_months" },
  { pattern: /3\s?-?\s?6\s?month|q[23]/i, value: "3_6_months" },
  { pattern: /6\s?-?\s?12\s?month|next\s?year/i, value: "6_12_months" },
  { pattern: /no rush|exploring|just looking|not sure/i, value: "exploring" },
];

const DM_YES = /\b(owner|founder|ceo|md|director|manager|head of|decision|sign off|i decide|i can approve)\b/i;
const DM_NO = /\b(just curious|researching|not the decision|recommend|on behalf of)\b/i;

export function extractFromMessage(message: string, current: QualificationState): { state: QualificationState } {
  const next: QualificationState = { ...current };
  const text = message.trim();
  if (!next.email) {
    const m = text.match(EMAIL_RE);
    if (m) next.email = m[0];
  }
  if (!next.phone) {
    const m = text.match(PHONE_RE);
    if (m && /\d{6,}/.test(m[0])) {
      const c = m[0].trim();
      if (!c.includes("@") && c.replace(/\D/g, "").length >= 7) next.phone = c;
    }
  }
  if (!next.budget) for (const { pattern, value } of BUDGET_PATTERNS) if (pattern.test(text)) { next.budget = value; break; }
  if (!next.timeline) for (const { pattern, value } of TIMELINE_PATTERNS) if (pattern.test(text)) { next.timeline = value; break; }
  if (next.decisionMaker === null) {
    if (DM_YES.test(text)) next.decisionMaker = true;
    else if (DM_NO.test(text)) next.decisionMaker = false;
  }
  const detected = detectIndustry(text);
  if (detected && !next.industry) next.industry = detected;
  // Capture the FIRST substantive message as the challenge.
  // A message is "substantive" if it has 3+ words and isn't just an email/phone.
  if (!next.challenge && text.split(/\s+/).length >= 3 && !next.email && !next.phone) {
    const isJustGreeting = /^\s*(hi|hello|hey|good (morning|afternoon|evening)|greetings)\s*[.!?]?\s*$/i.test(text);
    if (!isJustGreeting) {
      next.challenge = text;
    }
  }
  return { state: next };
}

const NAME_PATTERNS = [
  /(?:my name is|i'?m|i am|call me)\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)/i,
  /^([A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)$/,
];

export function extractName(message: string, currentName: string | null): string | null {
  if (currentName) return currentName;
  const text = message.trim();
  for (const p of NAME_PATTERNS) { const m = text.match(p); if (m) return m[1]; }
  return null;
}

const BUSINESS_PATTERNS = [
  /(?:our company is|we are|our business is|my company is|i run|i own|we run)\s+([A-Z0-9][\w&' .-]{1,40})/i,
];

export function extractBusinessName(message: string, currentBusiness: string | null): string | null {
  if (currentBusiness) return currentBusiness;
  const text = message.trim();
  for (const p of BUSINESS_PATTERNS) { const m = text.match(p); if (m) return m[1].replace(/[.,!?]+$/, "").trim(); }
  return null;
}
