import { NextRequest, NextResponse } from "next/server";
import { orchestrate } from "@fnp/ai";
import type { SynthesizerQuery } from "@fnp/ai";
import { createServiceClient, getSupabase } from "@fnp/database";
import { getUser } from "@fnp/auth/server";
import { plans, type PlanTier } from "@fnp/payments";
import type { Ingredient } from "@fnp/types";
import { synthesizeSchema } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

async function getUserTier(authId: string): Promise<PlanTier> {
  const db = createServiceClient();
  const { data } = await db
    .from("users")
    .select("subscription_status, subscription_price_id")
    .eq("auth_id", authId)
    .single();

  if (data?.subscription_status === "active" && data.subscription_price_id) {
    const priceId = data.subscription_price_id;
    for (const plan of Object.values(plans)) {
      if (
        plan.stripePriceIdMonthly === priceId ||
        plan.stripePriceIdYearly === priceId
      ) {
        return plan.tier;
      }
    }
  }
  return "free";
}

async function getDailySynthesisCount(userId: string): Promise<number> {
  const db = createServiceClient();
  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);

  const { count } = await db
    .from("synthesis_cache")
    .select("*", { count: "exact", head: true })
    .gte("created_at", todayStart.toISOString())
    .contains("query_payload", { requester_id: userId });

  return count ?? 0;
}

export async function POST(request: NextRequest) {
  try {
    const parsed = synthesizeSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }
    const body = parsed.data as SynthesizerQuery;

    // Enforce edition scope
    if (body.edition !== "vitality") {
      return NextResponse.json(
        { error: "This endpoint only supports the vitality edition" },
        { status: 400 }
      );
    }

    const user = await getUser();
    if (!user) {
      return NextResponse.json(
        { error: "Authentication required for AI synthesis" },
        { status: 401 }
      );
    }

    const query: SynthesizerQuery = {
      ...body,
      requester_id: user.id,
    };

    const tier: PlanTier = await getUserTier(user.id);
    const limit = plans[tier].limits.aiCallsPerDay;
    if (Number.isFinite(limit)) {
      const used = await getDailySynthesisCount(user.id);
      if (used >= limit) {
        return NextResponse.json(
          {
            error: `Daily synthesis limit reached (${limit}/day). Upgrade your plan for more.`,
            limit,
            used,
            tier,
          },
          { status: 429 }
        );
      }
    }

    // Fetch ingredient data from Supabase
    const supabase = getSupabase();
    const { data: ingredients, error } = await supabase
      .from("ingredients")
      .select("*")
      .in("id", body.ingredient_ids);

    if (error) {
      return NextResponse.json(
        { error: "Failed to fetch ingredients" },
        { status: 500 }
      );
    }

    if (!ingredients?.length) {
      return NextResponse.json(
        { error: "No ingredients found for the given IDs" },
        { status: 404 }
      );
    }

    // Run the 3-tier orchestrator
    const result = await orchestrate(query, {
      ingredients: ingredients as Ingredient[],
    });

    return NextResponse.json(result);
  } catch (err) {
    console.error("[/api/synthesize] Error:", err);
    const status = err instanceof Error && err.message.includes("not configured") ? 503 : 500;
    return NextResponse.json(
      { error: status === 503 ? "Synthesis is temporarily unavailable" : "Synthesis failed" },
      { status }
    );
  }
}
