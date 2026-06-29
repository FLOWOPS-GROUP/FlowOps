import { NextResponse } from "next/server";
import { notifyQualifiedLead } from "@/lib/notify";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  let payload;
  try {
    payload = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  if (!payload?.leadId || typeof payload.leadScore !== "number") {
    return NextResponse.json({ error: "leadId and leadScore are required" }, { status: 400 });
  }
  await notifyQualifiedLead(payload);
  return NextResponse.json({ success: true });
}
