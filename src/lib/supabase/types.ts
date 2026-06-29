export type LeadStatus = "new" | "contacted" | "qualified" | "meeting_scheduled" | "won" | "lost";

export interface LeadRow {
  id: string;
  name: string | null;
  business_name: string | null;
  industry: string | null;
  email: string | null;
  phone: string | null;
  challenge: string | null;
  recommended_solution: string | null;
  lead_score: number;
  source: string | null;
  status: LeadStatus;
  created_at: string;
}

export interface ContactRow {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  message: string;
  created_at: string;
}

export type ConversationRole = "user" | "assistant" | "system";

export interface ConversationRow {
  id: string;
  session_id: string;
  role: ConversationRole;
  message: string;
  created_at: string;
}

export interface LeadInsert {
  name?: string | null;
  business_name?: string | null;
  industry?: string | null;
  email?: string | null;
  phone?: string | null;
  challenge?: string | null;
  recommended_solution?: string | null;
  lead_score?: number;
  source?: string;
  status?: LeadStatus;
}

export interface ContactInsert {
  name: string;
  email: string;
  phone?: string | null;
  message: string;
}

export interface ConversationInsert {
  session_id: string;
  role: ConversationRole;
  message: string;
}
