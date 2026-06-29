import type { QualificationState } from "@/lib/leads/types";
import type { ConversationState, Stage } from "./state";
import { computeStage, nextMissingField } from "./state";
import { recommend } from "@/lib/solutions/recommender";

export interface FallbackResponse {
  message: string;
  newState: ConversationState;
  recommendations: string[];
  readyForLead: boolean;
}

const GREETING = "Welcome to FlowOps Systems. We help businesses automate operations, build custom software, and grow through technology.\n\nWhat challenge are you trying to solve right now?";

const FILLERS: Record<keyof QualificationState, string[]> = {
  challenge: [
    "What business challenge would you like us to help you solve?",
    "What problem are you trying to solve for your business right now?",
  ],
  industry: [
    "Which industry does your business operate in?",
    "To point you at the right solution, what industry are you in?",
  ],
  name: [
    "May I have your name so I can personalize my recommendations?",
    "Who am I speaking with today?",
  ],
  email: [
    "What email should our team use to reach you with next steps?",
    "Could you share your email so we can send a tailored proposal?",
  ],
  businessName: [
    "What is the name of your business?",
    "What's the name of your company or business?",
  ],
  budget: [
    "Do you have an approximate budget in mind for this project?",
    "What budget range are you working with?",
  ],
  timeline: [
    "When are you looking to have this in place?",
    "What is your ideal timeline for getting started?",
  ],
  decisionMaker: [
    "Are you the decision-maker on this initiative?",
    "Will you be the one signing this off, or advising someone else?",
  ],
  phone: [
    "A phone number in case our specialist needs to call?",
    "What phone number can our team reach you on?",
  ],
  projectComplexity: [],
};

const READY_TO_RECOMMEND = [
  "Based on what you've shared, here is what I'd recommend:",
  "Given your situation, the strongest starting point would be:",
  "Here's what fits your situation best:",
];

const HANDOFF_INTRO = "Would you like a FlowOps specialist to contact you with a tailored proposal and next steps? If yes, please share your phone number and confirm your email.";

const POST_LEAD = "Thank you. A FlowOps specialist will be in touch within one business day. In the meantime, you can reach us at flowopsystems@gmail.com or 07936388107.";

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function questionForField(field: keyof QualificationState): string {
  const options = FILLERS[field];
  if (options.length > 0) return pick(options);
  return "What else should I know to tailor our recommendation for you?";
}

export function buildFallbackResponse(state: ConversationState, userMessage: string): FallbackResponse {
  void userMessage;
  const stage: Stage = state.stage;
  if (stage === "GREETING" && state.qualification.challenge === null) {
    return { message: GREETING, newState: { ...computeStage({ ...state, stage: "GREETING" }), lastAskedField: null }, recommendations: [], readyForLead: false };
  }

  const skipFields = state.skipFields ?? [];
  const next = nextMissingField(state.qualification, skipFields);
  const hasContact = !!(state.qualification.email && state.qualification.name);
  const hasSubstance = !!state.qualification.challenge;

  if (stage === "AWAITING_LEAD") {
    const stillMissing = nextMissingField(state.qualification, skipFields);
    if (stillMissing === "phone") {
      return {
        message: questionForField("phone"),
        newState: { ...computeStage(state), lastAskedField: "phone" },
        recommendations: recommend(state.qualification.industry, state.qualification.challenge).services,
        readyForLead: true,
      };
    }
    return {
      message: POST_LEAD,
      newState: { ...state, stage: "HANDOFF", lastAskedField: null },
      recommendations: recommend(state.qualification.industry, state.qualification.challenge).services,
      readyForLead: true,
    };
  }

  if (hasContact && hasSubstance) {
    const rec = recommend(state.qualification.industry, state.qualification.challenge);
    const intro = pick(READY_TO_RECOMMEND);
    const bullets = rec.services.map((s) => "- " + s).join("\n");
    return {
      message: intro + "\n\n" + bullets + "\n\n" + rec.rationale + "\n\n" + HANDOFF_INTRO,
      newState: { ...computeStage({ ...state, stage: "AWAITING_LEAD" }), lastAskedField: null },
      recommendations: rec.services,
      readyForLead: true,
    };
  }

  if (next) {
    return {
      message: questionForField(next),
      newState: { ...computeStage(state), lastAskedField: next },
      recommendations: [],
      readyForLead: false,
    };
  }

  return { message: "Thank you. A FlowOps specialist will be in touch shortly.", newState: { ...computeStage(state), lastAskedField: null }, recommendations: [], readyForLead: true };
}
