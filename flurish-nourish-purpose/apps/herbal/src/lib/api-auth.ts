import { NextRequest, NextResponse } from "next/server";
import { validateApiKey, checkRateLimit } from "@fnp/api-keys";

/**
 * Authenticate and rate-limit a public API request via API key.
 * Returns the key record on success, or a NextResponse error on failure.
 */
export async function authenticateApiRequest(request: NextRequest) {
  const authHeader = request.headers.get("authorization");
  if (!authHeader?.startsWith("Bearer ")) {
    return NextResponse.json(
      { error: "Missing or invalid Authorization header. Use: Bearer wiif_..." },
      { status: 401 }
    );
  }

  const rawKey = authHeader.slice(7);
  const keyRecord = await validateApiKey(rawKey);

  if (!keyRecord) {
    return NextResponse.json(
      { error: "Invalid or expired API key" },
      { status: 401 }
    );
  }

  const { allowed, remaining } = await checkRateLimit(
    keyRecord.id,
    keyRecord.rate_limit
  );
  if (!allowed) {
    return NextResponse.json(
      { error: "Rate limit exceeded. Try again later." },
      {
        status: 429,
        headers: {
          "Retry-After": "3600",
          "X-RateLimit-Limit": String(keyRecord.rate_limit),
          "X-RateLimit-Remaining": "0",
        },
      }
    );
  }

  return {
    keyRecord,
    headers: {
      "X-RateLimit-Limit": String(keyRecord.rate_limit),
      "X-RateLimit-Remaining": String(remaining),
    },
  };
}
