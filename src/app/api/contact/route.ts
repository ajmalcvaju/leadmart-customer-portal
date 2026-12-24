import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: string;
      mobile?: string;
      email?: string;
      category?: string;
      message?: string;
    };

    const mobile = (body.mobile ?? "").replace(/\D/g, "");
    if (!body.name?.trim() || !/^[6-9]\d{9}$/.test(mobile) || !body.email?.includes("@") || !body.category || !body.message?.trim()) {
      return NextResponse.json(
        { ok: false, error: "All fields are required and mobile must be a valid 10-digit Indian number." },
        { status: 400 }
      );
    }

    return NextResponse.json({
      ok: true,
      referenceId: `ENQ-2026-${Math.floor(1000 + Math.random() * 8999)}`,
      receivedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid enquiry payload." }, { status: 400 });
  }
}
