import { NextRequest, NextResponse } from "next/server";
import { authenticateApiRequest } from "@/lib/api-auth";
import { createServiceClient } from "@wi-if/database";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * GET /api/v1/ingredients/[slug]
 * Public REST API — get a single ingredient by slug.
 */
export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  const auth = await authenticateApiRequest(request);
  if (auth instanceof NextResponse) return auth;

  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("ingredients")
    .select("*")
    .eq("slug", params.slug)
    .eq("status", "published")
    .single();

  if (error || !data) {
    return NextResponse.json(
      { error: "Ingredient not found" },
      { status: 404, headers: auth.headers }
    );
  }

  return NextResponse.json({ data }, { headers: auth.headers });
}
