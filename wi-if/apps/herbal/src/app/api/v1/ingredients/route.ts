import { NextRequest, NextResponse } from "next/server";
import { authenticateApiRequest } from "@/lib/api-auth";
import { createServiceClient } from "@wi-if/database";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Escape ILIKE wildcard characters to prevent injection */
function escapeIlike(input: string): string {
  return input.replace(/[%_\\]/g, "\\$&");
}

/**
 * GET /api/v1/ingredients
 * Public REST API — query ingredients with filters.
 *
 * Query params: category, edition, alkaline_rating, q (search), page, per_page
 */
export async function GET(request: NextRequest) {
  const auth = await authenticateApiRequest(request);
  if (auth instanceof NextResponse) return auth;

  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const edition = searchParams.get("edition");
  const alkalineRating = searchParams.get("alkaline_rating");
  const query = searchParams.get("q");
  const page = Math.max(1, parseInt(searchParams.get("page") ?? "1", 10));
  const perPage = Math.min(100, Math.max(1, parseInt(searchParams.get("per_page") ?? "24", 10)));

  const supabase = createServiceClient();

  let dbQuery = supabase
    .from("ingredients")
    .select("*", { count: "exact" })
    .eq("status", "published");

  if (category) dbQuery = dbQuery.eq("category", category);
  if (edition) dbQuery = dbQuery.contains("editions", [edition]);
  if (alkalineRating) dbQuery = dbQuery.eq("alkaline_rating", alkalineRating);
  if (query) {
    const escaped = escapeIlike(query);
    dbQuery = dbQuery.or(`name_common.ilike.%${escaped}%,name_scientific.ilike.%${escaped}%`);
  }

  dbQuery = dbQuery
    .order("name_common")
    .range((page - 1) * perPage, page * perPage - 1);

  const { data, error, count } = await dbQuery;

  if (error) {
    return NextResponse.json(
      { error: "Database query failed" },
      { status: 500, headers: auth.headers }
    );
  }

  return NextResponse.json(
    {
      data: data ?? [],
      total: count ?? 0,
      page,
      per_page: perPage,
      has_more: (count ?? 0) > page * perPage,
    },
    { headers: auth.headers }
  );
}
