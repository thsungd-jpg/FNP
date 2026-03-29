import { NextRequest, NextResponse } from "next/server";
import { generateIngredientPdf } from "@fnp/pdf";
import { getSupabase, createServiceClient } from "@fnp/database";
import { getUser } from "@fnp/auth/server";
import { plans, type PlanTier } from "@fnp/payments";
import type { Ingredient, Edition } from "@fnp/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function getUserTier(authId: string): Promise<PlanTier> {
  const db = createServiceClient();
  const { data } = await db
    .from("users")
    .select("subscription_status, subscription_price_id")
    .eq("auth_id", authId)
    .single();
  if (data?.subscription_status === "active" && data.subscription_price_id) {
    for (const plan of Object.values(plans)) {
      if (
        plan.stripePriceIdMonthly === data.subscription_price_id ||
        plan.stripePriceIdYearly === data.subscription_price_id
      ) {
        return plan.tier;
      }
    }
  }
  return "free";
}

export async function GET(request: NextRequest) {
  const user = await getUser();
  if (!user) {
    return NextResponse.json({ error: "Authentication required" }, { status: 401 });
  }

  const tier = await getUserTier(user.id);
  if (!plans[tier].limits.pdfExports) {
    return NextResponse.json(
      { error: "PDF exports require a paid plan. Please upgrade to access this feature." },
      { status: 403 }
    );
  }

  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug");
  const edition = (searchParams.get("edition") ?? "cosmetology") as Edition;

  if (!slug) {
    return NextResponse.json({ error: "slug is required" }, { status: 400 });
  }

  const supabase = getSupabase();
  const { data: ingredient, error } = await supabase
    .from("ingredients")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .single();

  if (error || !ingredient) {
    return NextResponse.json({ error: "Ingredient not found" }, { status: 404 });
  }

  const pdf = generateIngredientPdf(ingredient as Ingredient, edition);

  return new NextResponse(Buffer.from(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${slug}-profile.pdf"`,
      "Cache-Control": "private, max-age=3600",
    },
  });
}
