import { SYSTEM_PROMPT } from "./prompt";
import { ollamaChat } from "./ollama";
import { buildFallbackResponse, type FallbackResponse } from "./fallback";
import { computeStage, newConversationState, resolveLastAskedField, type ConversationState } from "./state";
import { extractFromMessage, extractName, extractBusinessName } from "@/lib/leads/extract";
import { detectIndustryFromShortReply } from "@/lib/solutions/recommender";
import { inferComplexity } from "@/lib/leads/score";
import { recommend } from "@/lib/solutions/recommender";

function isShortReply(text: string): boolean {
  const t = text.trim();
  if (t.length === 0) return false;
  if (t.length > 80) return false;
  // If it contains a period and is a full sentence, it's not a short reply
  if (/[.!?]/.test(t) && t.split(/\s+/).length > 6) return false;
  return true;
}

export interface ProcessInput {
  state?: ConversationState;
  message: string;
  history?: Array<{ role: "user" | "assistant"; content: string }>;
}

export interface ProcessOutput {
  assistantMessage: string;
  state: ConversationState;
  recommendations: string[];
  readyForLead: boolean;
  usedFallback: boolean;
}

export async function processMessage(input: ProcessInput): Promise<ProcessOutput> {
  const state = input.state || newConversationState();
  const { state: afterExtract } = extractFromMessage(input.message, state.qualification);

  // If we last asked for a specific field and the user gave a short reply,
  // accept that reply as the answer to that field.
  let qWithCarryover = afterExtract;
  const lastAsked = state.lastAskedField;
  if (lastAsked && isShortReply(input.message)) {
    if (lastAsked === "name" && !qWithCarryover.name) {
      qWithCarryover = { ...qWithCarryover, name: input.message.trim() };
    } else if (lastAsked === "businessName" && !qWithCarryover.businessName) {
      qWithCarryover = { ...qWithCarryover, businessName: input.message.trim() };
    } else if (lastAsked === "industry" && !qWithCarryover.industry) {
      const direct = detectIndustryFromShortReply(input.message) || input.message.trim();
      qWithCarryover = { ...qWithCarryover, industry: direct };
    } else if (lastAsked === "budget" && !qWithCarryover.budget) {
      qWithCarryover = { ...qWithCarryover, budget: input.message.trim() };
    } else if (lastAsked === "timeline" && !qWithCarryover.timeline) {
      qWithCarryover = { ...qWithCarryover, timeline: input.message.trim() };
    } else if (lastAsked === "decisionMaker" && qWithCarryover.decisionMaker === null) {
      const yes = /\b(yes|yeah|yep|sure|i am|i do)\b/i.test(input.message);
      const no = /\b(no|not|nope)\b/i.test(input.message);
      if (yes) qWithCarryover = { ...qWithCarryover, decisionMaker: true };
      else if (no) qWithCarryover = { ...qWithCarryover, decisionMaker: false };
    }
  }

  const enriched: ConversationState = {
    ...state,
    qualification: {
      ...qWithCarryover,
      name: qWithCarryover.name || extractName(input.message, state.qualification.name),
      businessName: qWithCarryover.businessName || extractBusinessName(input.message, state.qualification.businessName),
      projectComplexity: qWithCarryover.projectComplexity === "unknown" ? inferComplexity(qWithCarryover.challenge) : qWithCarryover.projectComplexity,
    },
  };
  enriched.lastAskedField = resolveLastAskedField(state.lastAskedField, enriched.qualification);
  const progressed = computeStage(enriched);
  const fallback: FallbackResponse = buildFallbackResponse(progressed, input.message);

  if (progressed.stage === "GREETING" && progressed.qualification.challenge === null) {
    return { assistantMessage: fallback.message, state: fallback.newState, recommendations: [], readyForLead: false, usedFallback: true };
  }

  const ollamaUrl = process.env.OLLAMA_URL?.trim();
  const ollamaModel = process.env.OLLAMA_MODEL?.trim() || "llama3.1";
  const ollamaTimeout = Number(process.env.OLLAMA_TIMEOUT_MS) || 15000;

  if (ollamaUrl) {
    const recent = (input.history || []).slice(-8);
    const messages = [
      { role: "system" as const, content: SYSTEM_PROMPT },
      ...recent.map((m) => ({ role: m.role as "user" | "assistant", content: m.content })),
      { role: "user" as const, content: input.message },
    ];
    const llm = await ollamaChat(ollamaUrl, { model: ollamaModel, messages, options: { temperature: 0.4, num_predict: 220 } }, ollamaTimeout);
    if (llm.ok) {
      const mustAskForLead = progressed.stage === "AWAITING_LEAD" && !/(specialist|contact you|reach you|proposal|next steps)/i.test(llm.content);
      if (mustAskForLead) {
        return { assistantMessage: llm.content + "\n\n" + fallback.message, state: fallback.newState, recommendations: fallback.recommendations, readyForLead: true, usedFallback: false };
      }
      return {
        assistantMessage: llm.content,
        state: { ...progressed, lastAskedField: fallback.newState.lastAskedField },
        recommendations: progressed.stage === "AWAITING_LEAD" ? fallback.recommendations : recommend(progressed.qualification.industry, progressed.qualification.challenge).services,
        readyForLead: fallback.readyForLead,
        usedFallback: false,
      };
    }
  }

  return { assistantMessage: fallback.message, state: fallback.newState, recommendations: fallback.recommendations, readyForLead: fallback.readyForLead, usedFallback: true };
}
