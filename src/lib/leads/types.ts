export interface QualificationState {
  name: string | null;
  businessName: string | null;
  industry: string | null;
  email: string | null;
  phone: string | null;
  challenge: string | null;
  budget: string | null;
  timeline: string | null;
  decisionMaker: boolean | null;
  projectComplexity: "small" | "medium" | "large" | "unknown";
}

export const emptyQualification: QualificationState = {
  name: null,
  businessName: null,
  industry: null,
  email: null,
  phone: null,
  challenge: null,
  budget: null,
  timeline: null,
  decisionMaker: null,
  projectComplexity: "unknown",
};
