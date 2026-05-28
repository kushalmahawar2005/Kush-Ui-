import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const email = typeof body?.email === "string" ? body.email.trim() : "";

  if (!email) {
    return NextResponse.json(
      { ok: false, error: "Email is required." },
      { status: 400 }
    );
  }

  return NextResponse.json({
    ok: true,
    message: "Added to waitlist.",
    data: {
      email,
      name: body?.name ?? null,
      intent: body?.intent ?? null
    }
  });
}

export async function GET() {
  return NextResponse.json({ ok: true, message: "Waitlist endpoint ready." });
}
