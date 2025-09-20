import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const { pathname } = req.nextUrl;
    const token = req.nextauth.token;

    // Define protected and auth routes
    const protectedRoutes = [
      "/dashboard",
      "/questions",
      "/code-editor",
      "/profile",
      "/progress",
    ];
    const authRoutes = ["/auth/signin", "/auth/signup"];

    // Check if current path is protected
    const isProtectedRoute = protectedRoutes.some((route) =>
      pathname.startsWith(route)
    );

    // Check if current path is an auth route
    const isAuthRoute = authRoutes.some((route) => pathname.startsWith(route));

    // If user is authenticated and trying to access auth pages, redirect to dashboard
    if (token && isAuthRoute) {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }

    // If user is not authenticated and trying to access protected routes, redirect to signin
    if (!token && isProtectedRoute) {
      return NextResponse.redirect(new URL("/auth/signin", req.url));
    }

    // Allow the request to continue
    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: () => {
        // This callback is required but we handle authorization in the middleware function above
        return true;
      },
    },
  }
);

// Configure which routes the middleware should run on
export const config = {
  matcher: [
    // Match all routes except static files and API routes
    "/((?!api|_next/static|_next/image|favicon.ico|public).*)",
  ],
};
