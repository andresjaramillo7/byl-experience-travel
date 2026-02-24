export const runtime = "nodejs";
import { NextResponse } from "next/server";
import { leadSchema } from "@/lib/validations/lead";
import { getLeadStorage } from "@/lib/storage";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON" },
      { status: 400 }
    );
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const data = parsed.data;

  if (data.honeypot != null && String(data.honeypot).trim() !== "") {
    return NextResponse.json({ ok: true, ignored: true });
  }

  const payload = {
    name: data.name.trim(),
    email: data.email.trim(),
    phone: data.phone?.trim(),
    message: data.message?.trim(),
    timestamp: new Date().toISOString(),
  };

  try {
    const storage = getLeadStorage();
    await storage.saveLead(payload);
  } catch (err) {
    console.error("Lead storage failed:", err);
    return NextResponse.json(
      { error: "Failed to save lead" },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
