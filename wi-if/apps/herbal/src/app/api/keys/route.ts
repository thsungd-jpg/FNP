import { NextRequest, NextResponse } from "next/server";
import { getUser } from "@wi-if/auth/server";
import { createApiKey, listApiKeys, revokeApiKey } from "@wi-if/api-keys";
import { createServiceClient } from "@wi-if/database";
import { createKeySchema, revokeKeySchema } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** GET — list the user's API keys */
export async function GET() {
  try {
    const user = await getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Resolve internal user id
    const db = createServiceClient();
    const { data: profile } = await db
      .from("users")
      .select("id, role")
      .eq("auth_id", user.id)
      .single();

    if (!profile) {
      return NextResponse.json({ error: "User profile not found" }, { status: 404 });
    }

    // Only practitioner and admin can use the API
    if (!["practitioner", "admin"].includes(profile.role)) {
      return NextResponse.json(
        { error: "API access requires Practitioner tier" },
        { status: 403 }
      );
    }

    const keys = await listApiKeys(profile.id);
    return NextResponse.json({ keys });
  } catch (err) {
    console.error("[/api/keys] GET Error:", err);
    return NextResponse.json({ error: "Failed to list keys" }, { status: 500 });
  }
}

/** POST — create a new API key */
export async function POST(request: NextRequest) {
  try {
    const user = await getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const db = createServiceClient();
    const { data: profile } = await db
      .from("users")
      .select("id, role")
      .eq("auth_id", user.id)
      .single();

    if (!profile || !["practitioner", "admin"].includes(profile.role)) {
      return NextResponse.json(
        { error: "API access requires Practitioner tier" },
        { status: 403 }
      );
    }

    const parsed = createKeySchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { key, record } = await createApiKey({
      userId: profile.id,
      name: parsed.data.name,
      tier: parsed.data.tier,
    });

    return NextResponse.json({ key, record }, { status: 201 });
  } catch (err) {
    console.error("[/api/keys] POST Error:", err);
    return NextResponse.json({ error: "Failed to create key" }, { status: 500 });
  }
}

/** DELETE — revoke an API key */
export async function DELETE(request: NextRequest) {
  try {
    const user = await getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const db = createServiceClient();
    const { data: profile } = await db
      .from("users")
      .select("id")
      .eq("auth_id", user.id)
      .single();

    if (!profile) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const parsed = revokeKeySchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    await revokeApiKey(parsed.data.keyId, profile.id);
    return NextResponse.json({ revoked: true });
  } catch (err) {
    console.error("[/api/keys] DELETE Error:", err);
    return NextResponse.json({ error: "Failed to revoke key" }, { status: 500 });
  }
}
