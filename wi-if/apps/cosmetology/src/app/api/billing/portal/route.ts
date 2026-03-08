import { NextRequest, NextResponse } from "next/server";
import { createPortalSession } from "@wi-if/payments";
import { getUser } from "@wi-if/auth/server";
import { createServiceClient } from "@wi-if/database";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const user = await getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const db = createServiceClient();
    const { data: profile } = await db
      .from("users")
      .select("stripe_customer_id")
      .eq("auth_id", user.id)
      .single();

    if (!profile?.stripe_customer_id) {
      return NextResponse.json(
        { error: "No active subscription found" },
        { status: 404 }
      );
    }

    const origin = request.headers.get("origin") ?? "https://cosmetology.wi-if.com";

    const { url } = await createPortalSession({
      customerId: profile.stripe_customer_id,
      returnUrl: `${origin}/billing`,
    });

    return NextResponse.json({ url });
  } catch (err) {
    console.error("[/api/billing/portal] Error:", err);
    return NextResponse.json(
      { error: "Failed to create portal session" },
      { status: 500 }
    );
  }
}
