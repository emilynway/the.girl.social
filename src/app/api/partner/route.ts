import { NextRequest, NextResponse } from "next/server";
import { submitToHubspot } from "@/lib/hubspot";
import { partnerNote, partnerOptions, type PartnerInquiry } from "@/lib/partner";

const MAX_LENGTH = 3000;

function text(value: unknown) {
  return typeof value === "string" ? value.trim().slice(0, MAX_LENGTH) : "";
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const picked: unknown[] = Array.isArray(body?.options) ? body.options : [];
  const form: PartnerInquiry = {
    name: text(body?.name),
    email: text(body?.email),
    company: text(body?.company),
    website: text(body?.website),
    message: text(body?.message),
    options: partnerOptions.map((o) => o.id).filter((id) => picked.includes(id)),
  };

  if (!form.name || !form.email.includes("@") || !form.company || form.options.length === 0) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  try {
    await submitToHubspot("HUBSPOT_PARTNER_FORM_ID", [
      { name: "firstname", value: form.name },
      { name: "email", value: form.email },
      { name: "company", value: form.company },
      { name: "message", value: partnerNote(form) },
    ]);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "That didn't send." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
