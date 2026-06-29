import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase/server";
import type { ConversationInsert, ConversationRow } from "@/lib/supabase/types";
import { processMessage, type ProcessInput } from "@/lib/ai/engine";
import { mergeConversationState, type ConversationState } from "@/lib/ai/state";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface ChatRequestBody {
  sessionId?: string;
  message: string;
  state?: Partial<ConversationState>;
  history?: Array<{ role: "user" | "assistant"; content: string }>;
}

function newSessionId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
}

export async function POST(req: Request) {
  let body: ChatRequestBody;
  try {
    body = (await req.json()) as ChatRequestBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const message = body.message?.trim();
  if (!message) return NextResponse.json({ error: "Message is required" }, { status: 400 });
  if (message.length > 2000) return NextResponse.json({ error: "Message too long (max 2000 chars)" }, { status: 400 });

  const sessionId = body.sessionId?.trim() || newSessionId();
  const supabase = getSupabaseAdmin();

  const userTurn: ConversationInsert = { session_id: sessionId, role: "user", message };
  const persistUser = await supabase.from("conversations").insert(userTurn);
  if (persistUser.error) console.error("[chat] persist user error:", persistUser.error);

  const inputState = body.state ? mergeConversationState(body.state) : undefined;

  const input: ProcessInput = { state: inputState, message, history: body.history };

  let result;
  try {
    result = await processMessage(input);
  } catch (err) {
    console.error("[chat] processMessage crashed:", err);
    return NextResponse.json({ error: "Conversation engine error" }, { status: 500 });
  }

  const assistantTurn: ConversationInsert = { session_id: sessionId, role: "assistant", message: result.assistantMessage };
  const persistAssistant = await supabase.from("conversations").insert(assistantTurn);
  if (persistAssistant.error) console.error("[chat] persist assistant error:", persistAssistant.error);

  const { data: recent } = await supabase
    .from("conversations")
    .select("role, message, created_at")
    .eq("session_id", sessionId)
    .order("created_at", { ascending: false })
    .limit(30);

  const history = ((recent || []) as Pick<ConversationRow, "role" | "message" | "created_at">[])
    .reverse()
    .map((r) => ({ role: r.role, content: r.message }))
    .filter((r) => r.role === "user" || r.role === "assistant");

  return NextResponse.json({
    sessionId,
    assistantMessage: result.assistantMessage,
    state: result.state,
    recommendations: result.recommendations,
    readyForLead: result.readyForLead,
    usedFallback: result.usedFallback,
    history,
  });
}
