import { NextRequest, NextResponse } from "next/server";
import { hostIdeaNote, hostKinds, type HostIdea } from "@/lib/host";
import { HubspotNotConfiguredError, submitToHubspot } from "@/lib/hubspot";

const MAX_LENGTH = 3000;

function text(value: unknown) {
  return typeof value === "string" ? value.trim().slice(0, MAX_LENGTH) : "";
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const form: HostIdea = {
    name: text(body?.name),
    email: text(body?.email),
    kind: text(body?.kind),
    idea: text(body?.idea),
    whenWhere: text(body?.whenWhere),
    instagram: text(body?.instagram),
  };

  if (
    !form.name ||
    !form.email.includes("@") ||
    !form.idea ||
    !(hostKinds as readonly string[]).includes(form.kind)
  ) {
    return NextResponse.json(
      { error: "Please fill in your name, email and idea." },
      { status: 400 }
    );
  }

  try {
    // HubSpot silently drops any field the form doesn't have, so this form
    // needs First name, Email and Message.
    await submitToHubspot("HUBSPOT_HOST_FORM_ID", [
      { name: "firstname", value: form.name },
      { name: "email", value: form.email },
      { name: "message", value: hostIdeaNote(form) },
    ]);
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "That didn't send." },
      { status: err instanceof HubspotNotConfiguredError ? 503 : 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
