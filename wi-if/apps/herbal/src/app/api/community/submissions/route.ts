import { NextRequest, NextResponse } from "next/server";
import { getUser } from "@wi-if/auth/server";
import { createServiceClient } from "@wi-if/database";
import { createSubmission, listSubmissions } from "@wi-if/community";
import { submissionSchema } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** GET — list the user's submissions */
export async function GET(request: NextRequest) {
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

    const { searchParams } = new URL(request.url);
    const result = await listSubmissions({
      userId: profile.id,
      status: searchParams.get("status") as never,
      page: parseInt(searchParams.get("page") ?? "1", 10),
    });

    return NextResponse.json(result);
  } catch (err) {
    console.error("[/api/community/submissions] GET Error:", err);
    return NextResponse.json({ error: "Failed to list submissions" }, { status: 500 });
  }
}

/** POST — create a new community submission */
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

    if (!profile) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Must be at least pro tier to submit
    if (!["pro", "practitioner", "admin", "contributor"].includes(profile.role)) {
      return NextResponse.json(
        { error: "Community submissions require Pro tier or above" },
        { status: 403 }
      );
    }

    const parsed = submissionSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }
    const body = parsed.data;

    const submission = await createSubmission({
      userId: profile.id,
      submissionType: body.submission_type,
      edition: body.edition,
      title: body.title,
      content: body.content,
      sources: body.sources,
    });

    return NextResponse.json({ submission }, { status: 201 });
  } catch (err) {
    console.error("[/api/community/submissions] POST Error:", err);
    return NextResponse.json({ error: "Failed to create submission" }, { status: 500 });
  }
}
