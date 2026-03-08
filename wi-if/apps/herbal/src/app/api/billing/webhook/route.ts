import { NextRequest, NextResponse } from "next/server";
import { handleWebhookEvent } from "@wi-if/payments/webhook";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json(
      { error: "Missing stripe-signature header" },
      { status: 400 }
    );
  }

  try {
    const body = await request.text();
    const result = await handleWebhookEvent(body, signature);
    return NextResponse.json(result);
  } catch (err) {
    console.error("[/api/billing/webhook] Error:", err);
    return NextResponse.json(
      { error: "Webhook processing failed" },
      { status: 400 }
    );
  }
}
