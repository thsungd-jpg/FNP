import { NextRequest, NextResponse } from "next/server";
import { createCheckoutSession } from "@fnp/payments";
import { createServerClient, getUser } from "@fnp/auth/server";
import { checkoutSchema } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const user = await getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const db = createServerClient();
    const { data: profile } = await db
      .from("users")
      .select("id")
      .eq("auth_id", user.id)
      .single();

    if (!profile) {
      return NextResponse.json({ error: "User profile not found" }, { status: 404 });
    }

    const parsed = checkoutSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { priceId } = parsed.data;

    const origin = request.headers.get("origin") ?? "https://cosmetology.fnp.com";

    const { url } = await createCheckoutSession({
      userId: profile.id,
      email: user.email ?? "",
      priceId,
      successUrl: `${origin}/billing?success=true`,
      cancelUrl: `${origin}/billing?canceled=true`,
    });

    return NextResponse.json({ url });
  } catch (err) {
    console.error("[/api/billing/checkout] Error:", err);
    return NextResponse.json(
      { error: "Failed to create checkout session" },
      { status: 500 }
    );
  }
}
