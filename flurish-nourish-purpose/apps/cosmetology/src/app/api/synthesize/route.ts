import { NextRequest, NextResponse } from "next/server";
import type { SynthesizerQuery } from "@fnp/ai";
import { synthesizeLocal } from "@fnp/ai/local";
import type { Ingredient } from "@fnp/types";
import { synthesizeSchema } from "@/lib/validation";
import { ingredients as cosmetologyIngredients } from "@/data/ingredients";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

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
    if (body.edition !== "cosmetology") {
      return NextResponse.json(
        { error: "This endpoint only supports the cosmetology edition" },
        { status: 400 }
      );
    }

    const ingredientMap = new Map(
      cosmetologyIngredients.map((ingredient) => [ingredient.id, ingredient])
    );
    const ingredients = body.ingredient_ids
      .map((ingredientId) => ingredientMap.get(ingredientId))
      .filter((ingredient): ingredient is Ingredient => Boolean(ingredient));

    if (!ingredients.length) {
      return NextResponse.json(
        { error: "No ingredients found for the given IDs" },
        { status: 404 }
      );
    }

    const result = synthesizeLocal(body, ingredients);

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
