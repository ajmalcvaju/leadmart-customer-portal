import { NextResponse } from "next/server";
import crypto from "crypto";

const processedIdempotencyKeys = new Set<string>();

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      razorpayOrderId?: string;
      razorpayPaymentId?: string;
      razorpaySignature?: string;
      idempotencyKey?: string;
    };

    if (!body.razorpayOrderId || !body.razorpayPaymentId || !body.idempotencyKey) {
      return NextResponse.json({ verified: false, error: "Missing payment verification parameters." }, { status: 400 });
    }

    // Prevent duplicate processing on repeated webhooks/callbacks
    if (processedIdempotencyKeys.has(body.idempotencyKey)) {
      return NextResponse.json({
        verified: true,
        duplicateCallback: true,
        razorpayPaymentId: body.razorpayPaymentId,
      });
    }

    const secret = process.env.RAZORPAY_KEY_SECRET;
    if (secret) {
      const expected = crypto
        .createHmac("sha256", secret)
        .update(`${body.razorpayOrderId}|${body.razorpayPaymentId}`)
        .digest("hex");
      if (expected !== body.razorpaySignature) {
        return NextResponse.json({ verified: false, error: "Invalid Razorpay signature." }, { status: 400 });
      }
    } else if (process.env.NODE_ENV === "production" && process.env.NEXT_PUBLIC_PORTAL_MODE === "live") {
      return NextResponse.json({ verified: false, error: "Razorpay secret not configured." }, { status: 503 });
    }

    processedIdempotencyKeys.add(body.idempotencyKey);

    return NextResponse.json({
      verified: true,
      duplicateCallback: false,
      mode: secret ? "live-hmac" : "demo",
      razorpayPaymentId: body.razorpayPaymentId,
    });
  } catch {
    return NextResponse.json({ verified: false, error: "Verification failed." }, { status: 400 });
  }
}
