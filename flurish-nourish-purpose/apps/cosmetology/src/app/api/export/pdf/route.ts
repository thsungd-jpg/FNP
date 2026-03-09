import { NextRequest, NextResponse } from "next/server";
import { generateIngredientPdf } from "@fnp/pdf";
import { createServiceClient } from "@fnp/database";
import type { Ingredient, Edition } from "@fnp/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug");
  const edition = (searchParams.get("edition") ?? "cosmetology") as Edition;

  if (!slug) {
    return NextResponse.json({ error: "slug is required" }, { status: 400 });
  }

  const supabase = createServiceClient();
  const { data: ingredient, error } = await supabase
    .from("ingredients")
    .select("*")
    .eq("slug", slug)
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
