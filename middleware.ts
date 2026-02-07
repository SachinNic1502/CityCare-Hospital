import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyToken } from "./src/lib/auth";

// Paths that require authentication
const PROTECTED_PATHS = ["/admin/dashboard", "/admin/settings"];

// Paths that are only for guests (redirect if authenticated)
const GUEST_ONLY_PATHS = ["/login", "/seed-admin"];

// API paths that require authentication
const PROTECTED_API_PATHS = ["/api/appointments", "/api/admin"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("auth-token")?.value;

  // Check if user is authenticated
  const user = token ? verifyToken(token) : null;

  // Protect admin routes
  if (PROTECTED_PATHS.some((path) => pathname.startsWith(path))) {
    if (!user) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  // Redirect logged-in users away from guest-only pages
  if (GUEST_ONLY_PATHS.some((path) => pathname.startsWith(path))) {
    if (user) {
      return NextResponse.redirect(new URL("/admin/dashboard", request.url));
    }
  }

  // Protect API routes
  if (PROTECTED_API_PATHS.some((path) => pathname.startsWith(path))) {
    if (!user) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    // Add user info to request headers for API routes
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-user-id", user.userId);
    requestHeaders.set("x-user-role", user.role);

    return NextResponse.next({
      request: {
        headers: requestHeaders,
      },
    });
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/login",
    "/seed-admin",
    "/api/appointments/:path*",
    "/api/admin/:path*",
  ],
};
