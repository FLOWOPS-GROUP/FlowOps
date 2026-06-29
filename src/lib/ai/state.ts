import type { QualificationState } from "@/lib/leads/types";
import { emptyQualification } from "@/lib/leads/types";

export type Stage = "GREETING" | "EXPLORING" | "QUALIFYING" | "AWAITING_LEAD" | "HANDOFF";

export interface ConversationState {
  stage: Stage;
  qualification: QualificationState;
  lastAskedField: keyof QualificationState | null;
  skipFields: Array<keyof QualificationState>;
}

export function newConversationState(): ConversationState {
  return { stage: "GREETING", qualification: { ...emptyQualification }, lastAskedField: null, skipFields: [] };
}

export function mergeConversationState(partial?: Partial<ConversationState>): ConversationState {
  const base = newConversationState();
  if (!partial) return base;
  return {
    stage: partial.stage ?? base.stage,
    lastAskedField: partial.lastAskedField !== undefined ? partial.lastAskedField : base.lastAskedField,
    skipFields: Array.isArray(partial.skipFields) ? partial.skipFields : base.skipFields,
    qualification: { ...base.qualification, ...(partial.qualification ?? {}) },
  };
}

function isFieldMissing(q: QualificationState, field: keyof QualificationState): boolean {
  if (field === "projectComplexity") return false;
  const v = q[field];
  if (field === "decisionMaker") return v === null;
  if (v === null || v === undefined) return true;
  if (typeof v === "string" && v.trim() === "") return true;
  return false;
}

export function nextMissingField(
  q: QualificationState,
  skipFields: Array<keyof QualificationState> = [],
): keyof QualificationState | null {
  const skipped = new Set(skipFields);
  const priority: Array<keyof QualificationState> = [
    "challenge",
    "industry",
    "name",
    "email",
    "businessName",
    "budget",
    "timeline",
    "decisionMaker",
    "phone",
  ];
  for (const field of priority) {
    if (skipped.has(field)) continue;
    if (isFieldMissing(q, field)) return field;
  }
  return null;
}

export function resolveLastAskedField(
  lastAsked: keyof QualificationState | null,
  q: QualificationState,
): keyof QualificationState | null {
  if (!lastAsked) return null;
  return isFieldMissing(q, lastAsked) ? lastAsked : null;
}

export function computeStage(state: ConversationState): ConversationState {
  const q = state.qualification;
  const hasContact = !!(q.email && q.name);
  const hasSubstance = !!q.challenge;
  let stage: Stage;
  if (hasContact && hasSubstance) stage = "AWAITING_LEAD";
  else if (hasSubstance) stage = "QUALIFYING";
  else if (state.stage === "GREETING") stage = "GREETING";
  else stage = "EXPLORING";
  return { ...state, stage };
}
