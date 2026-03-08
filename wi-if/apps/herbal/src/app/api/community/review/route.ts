import { NextRequest, NextResponse } from "next/server";
import { getUser } from "@wi-if/auth/server";
import { createServiceClient } from "@wi-if/database";
import {
  updateSubmissionStatus,
  listSubmissions,
  type SubmissionStatus,
} from "@wi-if/community";
import { reviewSchema } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** GET — list all submissions for reviewer dashboard */
export async function GET(request: NextRequest) {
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

    if (!profile || !["admin", "practitioner"].includes(profile.role)) {
      return NextResponse.json({ error: "Reviewer access required" }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    const result = await listSubmissions({
      status: (searchParams.get("status") as SubmissionStatus) ?? "pending",
      edition: searchParams.get("edition") as never,
      page: parseInt(searchParams.get("page") ?? "1", 10),
    });

    return NextResponse.json(result);
  } catch (err) {
    console.error("[/api/community/review] GET Error:", err);
    return NextResponse.json({ error: "Failed to list" }, { status: 500 });
  }
}

/** PATCH — update submission status (approve, reject, request revision) */
export async function PATCH(request: NextRequest) {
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

    if (!profile || !["admin", "practitioner"].includes(profile.role)) {
      return NextResponse.json({ error: "Reviewer access required" }, { status: 403 });
    }

    const parsed = reviewSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }
    const body = parsed.data;

    const updated = await updateSubmissionStatus({
      submissionId: body.submissionId,
      reviewerId: profile.id,
      status: body.status,
      reviewerNotes: body.reviewerNotes,
    });

    return NextResponse.json({ submission: updated });
  } catch (err) {
    console.error("[/api/community/review] PATCH Error:", err);
    return NextResponse.json({ error: "Failed to update" }, { status: 500 });
  }
}
