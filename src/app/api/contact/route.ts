import { NextResponse } from "next/server";
import { sendContactInquiryEmail } from "@/lib/email/contactInquiry";
import { getSupabaseAdmin } from "@/lib/supabase/server";
import type { ContactInsert } from "@/lib/supabase/types";
import { validateContactBody } from "@/lib/validation/contact";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const validation = validateContactBody(body);
  if (!validation.ok) {
    return NextResponse.json({ error: validation.error }, { status: validation.status });
  }

  const { name, email, phone, business, message } = validation.data;

  try {
    await sendContactInquiryEmail(validation.data);
  } catch (err) {
    console.error("[contact] email delivery error:", err);
    return NextResponse.json(
      {
        error:
          "We could not send your message right now. Please try again in a moment, or email us directly at flowopsystems@gmail.com.",
      },
      { status: 503 },
    );
  }

  const insert: ContactInsert = {
    name,
    email,
    phone,
    message: business ? `[Business: ${business}]\n\n${message}` : message,
  };

  try {
    const supabase = getSupabaseAdmin();
    const { error } = await supabase.from("contacts").insert(insert);
    if (error) console.error("[contact] database backup error:", error);
  } catch (err) {
    console.error("[contact] database backup error:", err);
  }

  return NextResponse.json({ success: true });
}
