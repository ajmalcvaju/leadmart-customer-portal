import { NextResponse } from "next/server";
import { checkPinServiceability } from "@/lib/serviceability";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const pin = searchParams.get("pin") ?? "";
  const result = checkPinServiceability(pin);
  return NextResponse.json(result, { status: /^\d{6}$/.test(pin.trim()) ? 200 : 400 });
}
