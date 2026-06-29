import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase/server";
import { scoreLead } from "@/lib/leads/score";
import type { QualificationState } from "@/lib/leads/types";
import { emptyQualification } from "@/lib/leads/types";
import { recommendAsString } from "@/lib/solutions/recommender";
import { notifyQualifiedLead } from "@/lib/notify";
import type { LeadInsert, LeadRow } from "@/lib/supabase/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface LeadRequestBody {
  sessionId?: string;
  qualification?: Partial<QualificationState>;
  source?: string;
}

import { isValidEmail } from "@/lib/validation/email";

export async function POST(req: Request) {
  let body: LeadRequestBody;
  try {
    body = (await req.json()) as LeadRequestBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const q: QualificationState = { ...emptyQualification, ...(body.qualification || {}) };

  if (!q.email || !isValidEmail(q.email)) {
    return NextResponse.json({ error: "A valid email is required to submit a lead." }, { status: 400 });
  }
  if (!q.name || q.name.trim().length < 2) {
    return NextResponse.json({ error: "Your name is required." }, { status: 400 });
  }

  const score = scoreLead(q);
  const recommendedSolution = recommendAsString(q.industry, q.challenge);

  const insert: LeadInsert = {
    name: q.name,
    business_name: q.businessName,
    industry: q.industry,
    email: q.email,
    phone: q.phone,
    challenge: q.challenge,
    recommended_solution: recommendedSolution,
    lead_score: score.total,
    source: body.source || "chat_widget",
    status: score.temperature === "hot" ? "qualified" : "new",
  };

  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("leads")
    .insert(insert)
    .select("id, created_at")
    .single<Pick<LeadRow, "id" | "created_at">>();

  if (error || !data) {
    console.error("[lead] insert error:", error);
    return NextResponse.json({ error: "Failed to save lead" }, { status: 500 });
  }

  void notifyQualifiedLead({
    leadId: data.id,
    name: q.name,
    businessName: q.businessName,
    industry: q.industry,
    email: q.email,
    phone: q.phone,
    challenge: q.challenge,
    recommendedSolution,
    leadScore: score.total,
    temperature: score.temperature,
    source: insert.source || "chat_widget",
    createdAt: data.created_at,
  });

  return NextResponse.json({
    success: true,
    leadId: data.id,
    score: score.total,
    temperature: score.temperature,
    recommendedSolution,
  });
}
