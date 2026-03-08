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
 * GET /api/v1/pral
 * Public REST API — query PRAL foods database.
 *
 * Query params: food_group, q (search), sort (pral_value|food_name), order (asc|desc), page, per_page
 */
export async function GET(request: NextRequest) {
  const auth = await authenticateApiRequest(request);
  if (auth instanceof NextResponse) return auth;

  const { searchParams } = new URL(request.url);
  const foodGroup = searchParams.get("food_group");
  const query = searchParams.get("q");
  const sort = searchParams.get("sort") ?? "pral_value";
  const order = searchParams.get("order") ?? "asc";
  const page = Math.max(1, parseInt(searchParams.get("page") ?? "1", 10));
  const perPage = Math.min(100, Math.max(1, parseInt(searchParams.get("per_page") ?? "24", 10)));

  const supabase = createServiceClient();

  let dbQuery = supabase
    .from("pral_foods")
    .select("*", { count: "exact" });

  if (foodGroup) dbQuery = dbQuery.eq("food_group", foodGroup);
  if (query) dbQuery = dbQuery.ilike("food_name", `%${escapeIlike(query)}%`);

  const validSort = ["pral_value", "food_name", "serving_size_g"].includes(sort) ? sort : "pral_value";
  dbQuery = dbQuery
    .order(validSort, { ascending: order !== "desc" })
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
