import type { QualificationState } from "./types";

export type LeadTemperature = "hot" | "warm" | "cold";

export interface ScoreBreakdown {
  total: number;
  temperature: LeadTemperature;
  factors: Record<string, number>;
}

const BUDGET_SCORES: Record<string, number> = {
  under_1k: 5,
  "1k_5k": 12,
  "5k_15k": 20,
  "15k_50k": 28,
  "50k_plus": 35,
};

const TIMELINE_SCORES: Record<string, number> = {
  urgent: 22,
  "1_3_months": 20,
  "3_6_months": 14,
  "6_12_months": 8,
  exploring: 2,
};

const COMPLEXITY_SCORES: Record<QualificationState["projectComplexity"], number> = {
  small: 5,
  medium: 12,
  large: 20,
  unknown: 6,
};

export function scoreLead(state: QualificationState): ScoreBreakdown {
  const factors: Record<string, number> = {};
  factors.budget = state.budget ? BUDGET_SCORES[state.budget] ?? 0 : 0;
  factors.timeline = state.timeline ? TIMELINE_SCORES[state.timeline] ?? 0 : 0;
  factors.decisionMaker = state.decisionMaker === true ? 18 : state.decisionMaker === false ? 0 : 5;
  factors.complexity = COMPLEXITY_SCORES[state.projectComplexity] ?? 0;
  let contact = 0;
  if (state.email) contact += 5;
  if (state.phone) contact += 3;
  if (state.name) contact += 1;
  if (state.businessName) contact += 1;
  factors.contact = Math.min(contact, 10);
  factors.clarity = state.challenge && state.industry ? 5 : state.challenge ? 3 : 0;
  const total = Math.min(100, Math.round(
    factors.budget + factors.timeline + factors.decisionMaker + factors.complexity + factors.contact + factors.clarity
  ));
  const temperature: LeadTemperature = total >= 80 ? "hot" : total >= 50 ? "warm" : "cold";
  return { total, temperature, factors };
}

export function inferComplexity(challenge: string | null): QualificationState["projectComplexity"] {
  if (!challenge) return "unknown";
  const text = challenge.toLowerCase();
  if (/\b(enterprise|corporate|multi-country|integrat|erp|full-stack|hospital|bank)\b/i.test(text)) return "large";
  if (/\b(landing page|small site|simple|basic|one-page|pos|single store)\b/i.test(text)) return "small";
  return "medium";
}
