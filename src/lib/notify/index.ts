export interface LeadNotificationPayload {
  leadId: string;
  name: string | null;
  businessName: string | null;
  industry: string | null;
  email: string | null;
  phone: string | null;
  challenge: string | null;
  recommendedSolution: string | null;
  leadScore: number;
  temperature: "hot" | "warm" | "cold";
  source: string;
  createdAt: string;
}

export const HOT_LEAD_THRESHOLD = 80;

export function isHotLead(score: number): boolean {
  return score >= HOT_LEAD_THRESHOLD;
}

async function postToWebhook(url: string, payload: LeadNotificationPayload) {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event: "flowops.lead.qualified", payload }),
      cache: "no-store",
    });
    if (!res.ok) return { ok: false, error: "Webhook HTTP " + res.status };
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Unknown error" };
  }
}

export async function notifyQualifiedLead(payload: LeadNotificationPayload): Promise<void> {
  if (!isHotLead(payload.leadScore)) return;
  const webhookUrl = process.env.N8N_LEAD_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[FlowOps] Hot lead but N8N_LEAD_WEBHOOK_URL not set", payload.leadId);
    }
    return;
  }
  const result = await postToWebhook(webhookUrl, payload);
  if (!result.ok) console.error("[FlowOps] Failed to notify:", result.error);
}
