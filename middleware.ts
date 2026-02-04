import { NextRequest } from "next/server";
import { auth } from "@/lib/auth.server";

export async function middleware(request: NextRequest) {
  const session = await auth();

  // Admin routes protection
  if (request.nextUrl.pathname.startsWith("/admin")) {
    if (!session?.user) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("callbackUrl", request.nextUrl.pathname);
      return Response.redirect(loginUrl);
    }

    if (!(session.user as any)?.isAdmin) {
      return Response.redirect(new URL("/", request.url));
    }
  }

  // Protected routes
  if (request.nextUrl.pathname.startsWith("/dashboard")) {
    if (!session?.user) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("callbackUrl", request.nextUrl.pathname);
      return Response.redirect(loginUrl);
    }
  }
}

export const config = {
  matcher: ["/admin/:path*", "/dashboard/:path*"],
};
