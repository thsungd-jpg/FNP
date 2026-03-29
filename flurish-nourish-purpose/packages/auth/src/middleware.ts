import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { type NextRequest, NextResponse } from "next/server";

/**
 * Shared middleware helper that refreshes the Supabase auth session on every
 * request. Each edition app calls this from its own `middleware.ts`.
 *
 * Pattern:
 * - Reads cookies from the incoming request
 * - Creates a Supabase server client that can read/write cookies
 * - Calls `getUser()` to refresh the session (sets new cookies if needed)
 * - Returns the (potentially updated) response with auth cookies
 */
export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet: Array<{ name: string; value: string; options: CookieOptions }>) {
          // Write cookies to the request (for downstream server code)
          cookiesToSet.forEach(({ name, value }: { name: string; value: string }) =>
            request.cookies.set(name, value)
          );
          // Write cookies to the response (for the browser)
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }: { name: string; value: string; options: CookieOptions }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // Refresh session — IMPORTANT: don't use getSession() here
  // because it reads from storage without validating the JWT.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Protected route patterns — redirect unauthenticated users to login
  const protectedPaths = [
    "/dashboard",
    "/collections",
    "/profile",
    "/settings",
    "/billing",
    "/api-keys",
    "/submissions",
    "/contribute",
  ];
  const isProtected = protectedPaths.some((path) =>
    request.nextUrl.pathname.startsWith(path)
  );

  if (isProtected && !user) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = "/login";
    loginUrl.searchParams.set("redirect", request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Already logged-in users visiting auth pages → redirect to home
  const authPaths = ["/login", "/signup", "/forgot-password"];
  const isAuthPage = authPaths.some((path) =>
    request.nextUrl.pathname.startsWith(path)
  );

  if (isAuthPage && user) {
    const homeUrl = request.nextUrl.clone();
    homeUrl.pathname = "/";
    return NextResponse.redirect(homeUrl);
  }

  return supabaseResponse;
}
